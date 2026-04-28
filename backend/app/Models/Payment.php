<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Payment extends Model
{
    protected $fillable = [
        'order_id', 'method', 'status', 'amount',
        'transaction_reference', 'proof_image',
        'payment_details', 'paid_at',
    ];

    protected $casts = [
        'amount'          => 'decimal:2',
        'payment_details' => 'array',
        'paid_at'         => 'datetime',
    ];

    public function order()
    {
        return $this->belongsTo(Order::class);
    }
}
