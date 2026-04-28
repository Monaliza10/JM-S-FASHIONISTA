<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\MeetupLocation;
use App\Models\PickupLocation;
use Illuminate\Http\Request;

class DeliveryController extends Controller
{
    public function pickupLocations()
    {
        return response()->json(PickupLocation::where('is_active', true)->get());
    }

    public function meetupLocations()
    {
        return response()->json(MeetupLocation::where('is_active', true)->get());
    }
}
