<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MeetupLocation extends Model
{
    protected $fillable = [
        'name', 'address', 'city',
        'available_time_slots', 'is_active',
    ];

    protected $casts = [
        'available_time_slots' => 'array',
        'is_active'            => 'boolean',
    ];

    public function orders()
    {
        return $this->hasMany(Order::class);
    }
}
