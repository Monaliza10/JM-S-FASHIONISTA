<?php

use App\Http\Controllers\Api\AdminController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\DeliveryController;
use App\Http\Controllers\Api\NewsletterController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\ProofController;
use App\Http\Controllers\Api\UserController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| JM'S Fashionista API Routes
|--------------------------------------------------------------------------
*/

// Public routes
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login',    [AuthController::class, 'login']);

// Email verification
Route::get('/email/verify/{id}/{hash}', [AuthController::class, 'verifyEmail'])
    ->name('verification.verify');

// Public product & category browsing
Route::get('/products',           [ProductController::class, 'index']);
Route::get('/products/{slug}',    [ProductController::class, 'show']);
Route::get('/categories',         [CategoryController::class, 'index']);
Route::get('/delivery/pickups',   [DeliveryController::class, 'pickupLocations']);
Route::get('/delivery/meetups',   [DeliveryController::class, 'meetupLocations']);
Route::post('/newsletter/subscribe', [NewsletterController::class, 'subscribe']);

// Authenticated routes
Route::middleware('auth:sanctum')->group(function () {
    // Auth
    Route::post('/logout',                    [AuthController::class, 'logout']);
    Route::get('/me',                         [AuthController::class, 'me']);
    Route::post('/email/verify/resend',       [AuthController::class, 'resendVerification']);

    // User profile
    Route::get('/profile',                    [UserController::class, 'profile']);
    Route::post('/profile',                   [UserController::class, 'updateProfile']);

    // Shipping addresses
    Route::get('/addresses',                  [UserController::class, 'addresses']);
    Route::post('/addresses',                 [UserController::class, 'storeAddress']);
    Route::put('/addresses/{address}',        [UserController::class, 'updateAddress']);
    Route::delete('/addresses/{address}',     [UserController::class, 'destroyAddress']);

    // KYC / Verification
    Route::post('/verification/submit', [\App\Http\Controllers\Api\VerificationController::class, 'submit']);
    Route::get('/admin/verifications/pending', [\App\Http\Controllers\Api\VerificationController::class, 'pending']);
    Route::post('/admin/verifications/{user}/verify', [\App\Http\Controllers\Api\VerificationController::class, 'verify']);

    // Orders
    Route::get('/orders', [OrderController::class, 'index']);
    Route::post('/orders', [OrderController::class, 'store']);
    Route::get('/orders/{orderNumber}', [OrderController::class, 'show']);
    Route::post('/orders/{order}/verify-qr', [OrderController::class, 'verifyQrCode']);

    // Admin routes
    Route::middleware('admin')->prefix('admin')->group(function () {
        // Dashboard
        Route::get('/dashboard',              [AdminController::class, 'dashboard']);
        Route::get('/inventory',              [AdminController::class, 'inventory']);

        // Products
        Route::post('/products',              [ProductController::class, 'store']);
        Route::put('/products/{product}',     [ProductController::class, 'update']);
        Route::delete('/products/{product}',  [ProductController::class, 'destroy']);

        // Categories
        Route::post('/categories',            [CategoryController::class, 'store']);
        Route::put('/categories/{category}',  [CategoryController::class, 'update']);
        Route::delete('/categories/{category}',[CategoryController::class, 'destroy']);

        // Order management
        Route::get('/orders',                 [OrderController::class, 'adminIndex']);
        Route::patch('/orders/{order}/status',[OrderController::class, 'updateStatus']);

        // Proof of fulfillment
        Route::post('/orders/{order}/proof',  [ProofController::class, 'store']);
    });
});
