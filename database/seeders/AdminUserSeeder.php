<?php
namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminUserSeeder extends Seeder
{
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'admin@nobelcraft.in'],
            [
                'name'              => 'Admin',
                'email'             => 'admin@nobelcraft.in',
                'password'          => Hash::make('Admin@123'),
                'email_verified_at' => now(),
                'is_admin'          => true,
            ],
        );
    }
}
