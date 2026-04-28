<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class VerificationController extends Controller
{
    /**
     * User: Submit KYC data
     */
    public function submit(Request $request)
    {
        $user = $request->user();

        if ($user->verification_status === 'verified') {
            return response()->json(['message' => 'Your account is already verified.'], 422);
        }

        $data = $request->validate([
            'id_type'      => 'required|string|max:50',
            'id_number'    => 'required|string|max:50',
            'id_front'     => 'required|image|max:5120',
            'id_back'      => 'nullable|image|max:5120',
        ]);

        $update = [
            'id_type'             => $data['id_type'],
            'id_number'           => $data['id_number'],
            'verification_status' => 'pending',
            'verification_notes'  => null,
        ];

        if ($request->hasFile('id_front')) {
            if ($user->id_front_path) Storage::disk('public')->delete($user->id_front_path);
            $update['id_front_path'] = $request->file('id_front')->store('kyc', 'public');
        }

        if ($request->hasFile('id_back')) {
            if ($user->id_back_path) Storage::disk('public')->delete($user->id_back_path);
            $update['id_back_path'] = $request->file('id_back')->store('kyc', 'public');
        }

        $user->update($update);

        return response()->json(['message' => 'Verification request submitted.', 'user' => $user->fresh()]);
    }

    /**
     * Admin: List pending verifications
     */
    public function pending(Request $request)
    {
        if (!$request->user()->isAdmin()) {
            abort(403);
        }

        $users = User::where('verification_status', 'pending')
            ->whereNotNull('id_type')
            ->latest()
            ->paginate(20);

        return response()->json($users);
    }

    /**
     * Admin: Approve/Reject verification
     */
    public function verify(Request $request, User $user)
    {
        if (!$request->user()->isAdmin()) {
            abort(403);
        }

        $data = $request->validate([
            'status' => 'required|in:verified,rejected',
            'notes'  => 'nullable|string|max:500',
        ]);

        $user->update([
            'verification_status' => $data['status'],
            'verification_notes'  => $data['notes'] ?? null,
        ]);

        return response()->json(['message' => "User verification status set to {$data['status']}.", 'user' => $user]);
    }
}
