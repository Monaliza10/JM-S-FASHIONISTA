<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Order extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'order_number', 'user_id', 'status', 'delivery_type',
        'pickup_location_id', 'qr_code_path',
        'meetup_location_id', 'meetup_date', 'meetup_time_slot',
        'shipping_address_id', 'tracking_number', 'courier',
        'subtotal', 'shipping_fee', 'total', 'notes',
    ];

    protected $casts = [
        'meetup_date' => 'date',
        'subtotal'    => 'decimal:2',
        'shipping_fee'=> 'decimal:2',
        'total'       => 'decimal:2',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function items()
    {
        return $this->hasMany(OrderItem::class);
    }

    public function payment()
    {
        return $this->hasOne(Payment::class);
    }

    public function pickupLocation()
    {
        return $this->belongsTo(PickupLocation::class);
    }

    public function meetupLocation()
    {
        return $this->belongsTo(MeetupLocation::class);
    }

    public function shippingAddress()
    {
        return $this->belongsTo(ShippingAddress::class);
    }

    public function proof()
    {
        return $this->hasOne(ProofOfFulfillment::class);
    }

    public static function generateOrderNumber(): string
    {
        return 'JMS-' . strtoupper(uniqid());
    }
}
