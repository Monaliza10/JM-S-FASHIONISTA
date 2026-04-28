<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use SimpleSoftwareIO\QrCode\Facades\QrCode;
use Illuminate\Support\Facades\Storage;
use Throwable;

class OrderController extends Controller
{
    public function index(Request $request)
    {
        $orders = $request->user()
            ->orders()
            ->with([
                'items.product.primaryImage',
                'payment',
                'pickupLocation',
                'meetupLocation',
            ])
            ->latest()
            ->paginate(10);

        return response()->json($orders);
    }

    public function show(Request $request, $orderNumber)
    {
        $order = Order::with([
                'items.product.primaryImage',
                'payment',
                'pickupLocation',
                'meetupLocation',
                'shippingAddress',
                'proof',
            ])
            ->where('order_number', $orderNumber)
            ->where('user_id', $request->user()->id)
            ->firstOrFail();

        return response()->json($order);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'delivery_type'        => 'required|in:pickup,meetup,shipping',
            'pickup_location_id'   => 'required_if:delivery_type,pickup|exists:pickup_locations,id',
            'meetup_location_id'   => 'required_if:delivery_type,meetup|exists:meetup_locations,id',
            'meetup_date'          => 'required_if:delivery_type,meetup|date|after_or_equal:today',
            'meetup_time_slot'     => 'required_if:delivery_type,meetup|string',
            'shipping_address_id'  => 'required_if:delivery_type,shipping|exists:shipping_addresses,id',
            'payment_method'       => 'required|in:gcash,maya,credit_card,debit_card,cod',
            'gcash_number'         => 'required_if:payment_method,gcash|string|max:30',
            'gcash_name'           => 'required_if:payment_method,gcash|string|max:120',
            'maya_number'          => 'required_if:payment_method,maya|string|max:30',
            'maya_name'            => 'required_if:payment_method,maya|string|max:120',
            'card_number'          => 'required_if:payment_method,credit_card|string|max:19',
            'cardholder_name'      => 'required_if:payment_method,credit_card|string|max:120',
            'expiry_date'          => 'required_if:payment_method,credit_card|string|max:5',
            'cvv'                  => 'required_if:payment_method,credit_card|string|max:4',
            'notes'                => 'nullable|string|max:500',
            'items'                => 'required|array|min:1',
            'items.*.product_id'   => 'required|exists:products,id',
            'items.*.quantity'     => 'required|integer|min:1',
            'items.*.size'         => 'nullable|string',
            'items.*.color'        => 'nullable|string',
        ]);

        return DB::transaction(function () use ($data, $request) {
            $subtotal = 0;
            $orderItems = [];

            foreach ($data['items'] as $item) {
                $product = Product::lockForUpdate()->findOrFail($item['product_id']);

                if ($product->stock < $item['quantity']) {
                    abort(422, "Insufficient stock for: {$product->name}");
                }

                $lineTotal    = $product->price * $item['quantity'];
                $subtotal    += $lineTotal;
                $orderItems[] = [
                    'product'    => $product,
                    'item_data'  => $item,
                    'unit_price' => $product->price,
                    'subtotal'   => $lineTotal,
                ];
            }

            $shippingFee = $data['delivery_type'] === 'shipping' ? 150.00 : 0.00;
            $total = $subtotal + $shippingFee;

            $order = Order::create([
                'order_number'        => Order::generateOrderNumber(),
                'user_id'             => $request->user()->id,
                'status'              => 'pending',
                'delivery_type'       => $data['delivery_type'],
                'pickup_location_id'  => $data['pickup_location_id'] ?? null,
                'meetup_location_id'  => $data['meetup_location_id'] ?? null,
                'meetup_date'         => $data['meetup_date'] ?? null,
                'meetup_time_slot'    => $data['meetup_time_slot'] ?? null,
                'shipping_address_id' => $data['shipping_address_id'] ?? null,
                'subtotal'            => $subtotal,
                'shipping_fee'        => $shippingFee,
                'total'               => $total,
                'notes'               => $data['notes'] ?? null,
            ]);

            foreach ($orderItems as $oi) {
                $order->items()->create([
                    'product_id'   => $oi['product']->id,
                    'product_name' => $oi['product']->name,
                    'unit_price'   => $oi['unit_price'],
                    'quantity'     => $oi['item_data']['quantity'],
                    'subtotal'     => $oi['subtotal'],
                    'size'         => $oi['item_data']['size'] ?? null,
                    'color'        => $oi['item_data']['color'] ?? null,
                ]);

                $oi['product']->decreaseStock($oi['item_data']['quantity']);
            }

            // Create payment record
            $paymentDetails = null;
            if ($data['payment_method'] === 'gcash') {
                $paymentDetails = [
                    'gcash_number' => $data['gcash_number'],
                    'gcash_name'   => $data['gcash_name'],
                ];
            } elseif ($data['payment_method'] === 'maya') {
                $paymentDetails = [
                    'maya_number' => $data['maya_number'],
                    'maya_name'   => $data['maya_name'],
                ];
            } elseif ($data['payment_method'] === 'credit_card') {
                // Store only last 4 digits for security
                $cardLast4 = substr($data['card_number'], -4);
                $paymentDetails = [
                    'cardholder_name' => $data['cardholder_name'],
                    'card_last4'      => $cardLast4,
                    'expiry_date'     => $data['expiry_date'],
                ];
            }

            $order->payment()->create([
                'method' => $data['payment_method'],
                'status' => $data['payment_method'] === 'cod' ? 'pending' : 'pending',
                'amount' => $total,
                'payment_details' => $paymentDetails,
            ]);

            // Generate QR code for pickup orders
            if ($data['delivery_type'] === 'pickup') {
                try {
                    $qrContent = json_encode([
                        'order_number' => $order->order_number,
                        'user'         => $request->user()->name,
                        'total'        => $total,
                    ]);

                    // Prefer SVG renderer so Windows dev setups work without Imagick.
                    $qrImage  = QrCode::format('svg')->size(300)->generate($qrContent);
                    $qrPath   = 'qrcodes/' . $order->order_number . '.svg';
                    Storage::disk('public')->put($qrPath, $qrImage);
                    $order->update(['qr_code_path' => $qrPath]);
                } catch (Throwable $e) {
                    report($e);
                }
            }

            $order->load(['items.product', 'payment', 'pickupLocation', 'meetupLocation']);

            return response()->json([
                'message' => 'Order placed successfully.',
                'order'   => $order,
                'qr_code_url' => $order->qr_code_path
                    ? Storage::disk('public')->url($order->qr_code_path)
                    : null,
            ], 201);
        });
    }

    public function updateStatus(Request $request, Order $order)
    {
        $data = $request->validate([
            'status'          => 'required|in:pending,confirmed,processing,ready_for_pickup,out_for_delivery,delivered,cancelled,refunded',
            'tracking_number' => 'nullable|string',
            'courier'         => 'nullable|string',
        ]);

        $order->update($data);

        return response()->json(['message' => 'Order status updated.', 'order' => $order]);
    }

    public function verifyQrCode(Request $request, Order $order)
    {
        // For pickup/meetup, status must be ready_for_pickup or processing? 
        // Let's just allow it if it's not already delivered/cancelled.
        if (in_array($order->status, ['delivered', 'cancelled', 'refunded'])) {
            return response()->json(['message' => "Order is already {$order->status}."], 422);
        }

        if (!in_array($order->delivery_type, ['pickup', 'meetup'])) {
            return response()->json(['message' => 'QR verification only available for pickup or meetup orders.'], 422);
        }

        $order->update([
            'status' => 'delivered',
        ]);

        return response()->json([
            'message' => 'Order verified and marked as delivered.',
            'order'   => $order
        ]);
    }

    // Admin: all orders
    public function adminIndex(Request $request)
    {
        $query = Order::with(['user', 'items', 'payment'])
            ->latest();

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }
        if ($request->filled('delivery_type')) {
            $query->where('delivery_type', $request->delivery_type);
        }

        return response()->json($query->paginate(20));
    }
}
