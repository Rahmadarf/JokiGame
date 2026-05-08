<?php

namespace Database\Seeders;

use App\Models\Game;
use Illuminate\Database\Seeder;

class GameSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $games = [
            ['name' => 'Mobile Legends', 'slug' => 'mobile-legends', 'description' => 'Mobile Legends: Bang Bang - Game MOBA mobile populer', 'is_active' => true],
            ['name' => 'PUBG Mobile', 'slug' => 'pubg-mobile', 'description' => 'PlayerUnknown\'s Battlegrounds Mobile - Game battle royale', 'is_active' => true],
            ['name' => 'Free Fire', 'slug' => 'free-fire', 'description' => 'Garena Free Fire - Game battle royale populer', 'is_active' => true],
            ['name' => 'Valorant', 'slug' => 'valorant', 'description' => 'Valorant - Game FPS taktis dari Riot Games', 'is_active' => true],
            ['name' => 'Genshin Impact', 'slug' => 'genshin-impact', 'description' => 'Genshin Impact - Game open world RPG', 'is_active' => true],
            ['name' => 'Honor of Kings', 'slug' => 'honor-of-kings', 'description' => 'Honor of Kings (Arena of Valor) - Game MOBA', 'is_active' => true],
            ['name' => 'League of Legends: Wild Rift', 'slug' => 'wild-rift', 'description' => 'Wild Rift - League of Legends versi mobile', 'is_active' => true],
            ['name' => 'Call of Duty Mobile', 'slug' => 'cod-mobile', 'description' => 'COD Mobile - Game FPS dari Activision', 'is_active' => true],
        ];

        foreach ($games as $game) {
            Game::updateOrCreate(['slug' => $game['slug']], $game);
        }
    }
}
