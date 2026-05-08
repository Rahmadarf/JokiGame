<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class WorkerGame extends Model
{
    /** @use HasFactory<\Database\Factories\WorkerGameFactory> */
    use HasFactory;

    #[Fillable(['worker_id', 'game_id', 'current_rank'])]

    public function worker(): BelongsTo
    {
        return $this->belongsTo(Worker::class);
    }

    public function game(): BelongsTo
    {
        return $this->belongsTo(Game::class);
    }
}