<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Order extends Model
{
    /** @use HasFactory<\Database\Factories\OrderFactory> */
    use HasFactory;

    protected $fillable = [
        'game_id', 'worker_id', 'admin_id', 'customer_name', 'customer_phone',
        'current_rank', 'target_rank', 'price', 'worker_commission',
        'status', 'notes', 'deadline', 'completed_at',
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'worker_commission' => 'decimal:2',
        'deadline' => 'date',
        'completed_at' => 'datetime',
    ];

    public function game(): BelongsTo
    {
        return $this->belongsTo(Game::class);
    }

    public function worker(): BelongsTo
    {
        return $this->belongsTo(Worker::class);
    }

    public function admin(): BelongsTo
    {
        return $this->belongsTo(User::class, 'admin_id');
    }
}
