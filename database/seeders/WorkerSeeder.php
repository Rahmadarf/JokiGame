<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Worker;
use App\Models\Game;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class WorkerSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $workersData = [
            [
                'name' => 'Rizky Worker',
                'email' => 'rizky@worker.test',
                'phone' => '081234567891',
                'bio' => 'Pro ML player, rank Mythical Glory sejak 2020',
                'games' => ['mobile-legends'],
            ],
            [
                'name' => 'Fajar Worker',
                'email' => 'fajar@worker.test',
                'phone' => '081234567892',
                'bio' => 'PUBG Expert, 100+ Booyah',
                'games' => ['pubg-mobile', 'cod-mobile'],
            ],
            [
                'name' => 'Dewi Worker',
                'email' => 'dewi@worker.test',
                'phone' => '081234567893',
                'bio' => 'Free Fire squad leader, rank Heroic',
                'games' => ['free-fire'],
            ],
        ];

        foreach ($workersData as $data) {
            $user = User::updateOrCreate(
                ['email' => $data['email']],
                [
                    'name' => $data['name'],
                    'email' => $data['email'],
                    'password' => Hash::make('password'),
                    'role' => 'worker',
                    'phone' => $data['phone'],
                ]
            );

            $worker = Worker::updateOrCreate(
                ['user_id' => $user->id],
                [
                    'phone' => $data['phone'],
                    'bio' => $data['bio'],
                    'balance' => rand(50000, 500000),
                    'status' => 'active',
                ]
            );

            // Attach games
            $gameIds = Game::whereIn('slug', $data['games'])->pluck('id');
            $worker->games()->sync($gameIds);
        }
    }
}
