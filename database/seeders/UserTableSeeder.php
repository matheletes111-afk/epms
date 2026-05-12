<?php

namespace Database\Seeders;

use App\Models\Admin;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class UserTableSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $users = [
            ['name' =>  'aman','email'=> 'aman@example.com','password'=> bcrypt('Demo@123@')],
            
            
        ];

        // User::insert($users);
        Admin::insert($users);
    }
}
