<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ProofOfFulfillment extends Model
{
    protected $fillable = [
        'order_id', 'uploaded_by', 'type',
        'photo_path', 'signature_path',
        'notes', 'fulfilled_at',
    ];

    protected $casts = [
        'fulfilled_at' => 'datetime',
    ];

    public function order()
    {
        return $this->belongsTo(Order::class);
    }

    public function uploadedBy()
    {
        return $this->belongsTo(User::class, 'uploaded_by');
    }
}
