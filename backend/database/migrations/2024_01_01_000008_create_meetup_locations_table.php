<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('meetup_locations', function (Blueprint $table) {
            $table->id();
            $table->string('name');           // e.g. "SM Mall Lobby"
            $table->string('address');
            $table->string('city');
            $table->json('available_time_slots'); // ["10:00 AM","1:00 PM","4:00 PM"]
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('meetup_locations');
    }
};
