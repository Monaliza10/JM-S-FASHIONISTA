<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ShippingAddress;
use Illuminate\Http\Request;

class UserController extends Controller
{
    public function profile(Request $request)
    {
        return response()->json($request->user()->load(['role', 'shippingAddresses']));
    }

    public function updateProfile(Request $request)
    {
        $data = $request->validate([
            'name'   => 'sometimes|string|max:255',
            'phone'  => 'nullable|string|max:20',
            'avatar' => 'nullable|image|max:2048',
        ]);

        if ($request->hasFile('avatar')) {
            $data['avatar'] = $request->file('avatar')->store('avatars', 'public');
        }

        $request->user()->update($data);

        return response()->json($request->user()->fresh()->load('role'));
    }

    public function addresses(Request $request)
    {
        return response()->json($request->user()->shippingAddresses()->get());
    }

    public function storeAddress(Request $request)
    {
        $data = $request->validate([
            'label'        => 'nullable|string|max:50',
            'full_name'    => 'required|string|max:255',
            'phone'        => 'required|string|max:20',
            'address_line1'=> 'required|string|max:255',
            'address_line2'=> 'nullable|string|max:255',
            'city'         => 'required|string|max:100',
            'province'     => 'required|string|max:100',
            'postal_code'  => 'required|string|max:10',
            'is_default'   => 'boolean',
        ]);

        if (!empty($data['is_default'])) {
            $request->user()->shippingAddresses()->update(['is_default' => false]);
        }

        $address = $request->user()->shippingAddresses()->create($data);

        return response()->json($address, 201);
    }

    public function updateAddress(Request $request, ShippingAddress $address)
    {
        $this->authorize('update', $address);
        $data = $request->validate([
            'label'        => 'nullable|string|max:50',
            'full_name'    => 'sometimes|string|max:255',
            'phone'        => 'sometimes|string|max:20',
            'address_line1'=> 'sometimes|string|max:255',
            'address_line2'=> 'nullable|string|max:255',
            'city'         => 'sometimes|string|max:100',
            'province'     => 'sometimes|string|max:100',
            'postal_code'  => 'sometimes|string|max:10',
            'is_default'   => 'boolean',
        ]);

        if (!empty($data['is_default'])) {
            $request->user()->shippingAddresses()->update(['is_default' => false]);
        }

        $address->update($data);
        return response()->json($address);
    }

    public function destroyAddress(ShippingAddress $address)
    {
        $this->authorize('delete', $address);
        $address->delete();
        return response()->json(['message' => 'Address removed.']);
    }
}
