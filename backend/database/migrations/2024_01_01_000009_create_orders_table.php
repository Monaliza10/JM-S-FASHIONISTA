<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('orders', function (Blueprint $table) {
            $table->id();
            $table->string('order_number')->unique();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->enum('status', [
                'pending', 'confirmed', 'processing',
                'ready_for_pickup', 'out_for_delivery',
                'delivered', 'cancelled', 'refunded'
            ])->default('pending');
            $table->enum('delivery_type', ['pickup', 'meetup', 'shipping']);

            // Pickup fields
            $table->foreignId('pickup_location_id')->nullable()->constrained('pickup_locations');
            $table->string('qr_code_path')->nullable();

            // Meetup fields
            $table->foreignId('meetup_location_id')->nullable()->constrained('meetup_locations');
            $table->date('meetup_date')->nullable();
            $table->string('meetup_time_slot')->nullable();

            // Shipping fields
            $table->foreignId('shipping_address_id')->nullable()->constrained('shipping_addresses');
            $table->string('tracking_number')->nullable();
            $table->string('courier')->nullable();

            $table->decimal('subtotal', 10, 2);
            $table->decimal('shipping_fee', 10, 2)->default(0);
            $table->decimal('total', 10, 2);
            $table->text('notes')->nullable();
            $table->timestamps();
            $table->softDeletes();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('orders');
    }
};
