<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Game extends Model
{
    /** @use HasFactory<\Database\Factories\GameFactory> */
    use HasFactory;

    protected $fillable = ['name', 'slug', 'icon', 'description', 'is_active'];

    public function workers(): BelongsToMany
    {
        return $this->belongsToMany(Worker::class, 'worker_games')->withPivot('current_rank')->withTimestamps();
    }

    public function workerGames(): HasMany
    {
        return $this->hasMany(WorkerGame::class);
    }

    public function orders(): HasMany
    {
        return $this->hasMany(Order::class);
    }
}
