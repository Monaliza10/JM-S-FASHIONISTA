<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Illuminate\Http\Request;

class AdminController extends Controller
{
    public function dashboard()
    {
        $stats = [
            'total_orders'    => Order::count(),
            'pending_orders'  => Order::where('status', 'pending')->count(),
            'total_revenue'   => Order::where('status', 'delivered')->sum('total'),
            'total_products'  => Product::where('is_active', true)->count(),
            'low_stock'       => Product::where('stock', '<=', 5)->where('is_active', true)->count(),
            'total_customers' => User::whereHas('role', fn($q) => $q->where('name', 'customer'))->count(),
            'pending_kyc'     => User::where('verification_status', 'pending')->count(),
            'recent_orders'   => Order::with(['user', 'payment'])->latest()->take(5)->get(),
        ];

        return response()->json($stats);
    }

    public function inventory()
    {
        $products = Product::with(['category', 'primaryImage'])
            ->orderBy('stock')
            ->get();

        return response()->json($products);
    }
}
