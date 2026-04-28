<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\ProofOfFulfillment;
use Illuminate\Http\Request;

class ProofController extends Controller
{
    public function store(Request $request, Order $order)
    {
        $data = $request->validate([
            'type'      => 'required|in:photo,signature,both',
            'photo'     => 'required_if:type,photo,both|image|max:5120',
            'signature' => 'required_if:type,signature,both|image|max:2048',
            'notes'     => 'nullable|string|max:500',
        ]);

        $proof = ['order_id' => $order->id, 'uploaded_by' => $request->user()->id, 'type' => $data['type'], 'notes' => $data['notes'] ?? null, 'fulfilled_at' => now()];

        if ($request->hasFile('photo')) {
            $proof['photo_path'] = $request->file('photo')->store('proofs', 'public');
        }
        if ($request->hasFile('signature')) {
            $proof['signature_path'] = $request->file('signature')->store('signatures', 'public');
        }

        $record = ProofOfFulfillment::updateOrCreate(['order_id' => $order->id], $proof);
        $order->update(['status' => 'delivered']);

        return response()->json(['message' => 'Proof uploaded.', 'proof' => $record]);
    }
}
