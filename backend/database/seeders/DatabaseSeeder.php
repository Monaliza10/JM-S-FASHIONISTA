<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\MeetupLocation;
use App\Models\PickupLocation;
use App\Models\Product;
use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Roles
        $adminRole    = Role::create(['name' => 'admin',    'display_name' => 'Administrator']);
        $customerRole = Role::create(['name' => 'customer', 'display_name' => 'Customer']);

        // Admin user
        User::create([
            'name'              => 'JMS Admin',
            'email'             => 'admin@jmsfashionista.com',
            // User model already has 'password' => 'hashed' cast,
            // so we store the plain value here and let Laravel hash it once.
            'password'          => 'Admin@1234',
            'role_id'           => $adminRole->id,
            'email_verified_at' => now(),
        ]);

        // Sample customer
        User::create([
            'name'              => 'Sample Customer',
            'email'             => 'customer@example.com',
            'password'          => 'Password@1',
            'role_id'           => $customerRole->id,
            'email_verified_at' => now(),
        ]);

        // Categories
        $categories = [
            ['name' => 'Tops',        'slug' => 'tops'],
            ['name' => 'Dresses',     'slug' => 'dresses'],
            ['name' => 'Pants',       'slug' => 'pants'],
            ['name' => 'Accessories', 'slug' => 'accessories'],
        ];
        foreach ($categories as $cat) {
            Category::create(array_merge($cat, ['is_active' => true]));
        }

        // Sample products
        $tops = Category::where('slug', 'tops')->first();
        Product::create([
            'category_id' => $tops->id,
            'name'        => 'Classic White Blouse',
            'slug'        => 'classic-white-blouse',
            'description' => 'Elegant white blouse perfect for any occasion.',
            'price'       => 599.00,
            'stock'       => 50,
            'size'        => 'S,M,L,XL',
            'color'       => 'White',
            'sku'         => 'TOP-001',
            'is_active'   => true,
            'is_featured' => true,
        ]);

        $dresses = Category::where('slug', 'dresses')->first();
        Product::create([
            'category_id' => $dresses->id,
            'name'        => 'Floral Summer Dress',
            'slug'        => 'floral-summer-dress',
            'description' => 'Light and breezy floral dress for summer days.',
            'price'       => 1299.00,
            'stock'       => 30,
            'size'        => 'XS,S,M,L',
            'color'       => 'Floral',
            'sku'         => 'DRESS-001',
            'is_active'   => true,
            'is_featured' => true,
        ]);

        // Pickup locations
        $locations = [
            ['branch_name' => 'JMS Makati Branch',  'address' => 'Makati Ave, Makati City',         'city' => 'Makati',   'operating_hours' => '10AM–9PM'],
            ['branch_name' => 'JMS BGC Branch',     'address' => '5th Ave, Bonifacio Global City',  'city' => 'Taguig',   'operating_hours' => '10AM–10PM'],
            ['branch_name' => 'JMS QC Branch',      'address' => 'Quezon Ave, Quezon City',         'city' => 'QC',       'operating_hours' => '9AM–8PM'],
        ];
        foreach ($locations as $loc) {
            PickupLocation::create(array_merge($loc, ['is_active' => true]));
        }

        // Meetup locations
        MeetupLocation::create([
            'name'                 => 'SM Mall of Asia Lobby',
            'address'              => 'SM MOA, Pasay City',
            'city'                 => 'Pasay',
            'available_time_slots' => ['10:00 AM', '1:00 PM', '4:00 PM', '7:00 PM'],
            'is_active'            => true,
        ]);
        MeetupLocation::create([
            'name'                 => 'Robinsons Galleria Main Entrance',
            'address'              => 'EDSA cor Ortigas Ave, QC',
            'city'                 => 'Quezon City',
            'available_time_slots' => ['11:00 AM', '2:00 PM', '5:00 PM'],
            'is_active'            => true,
        ]);
    }
}
