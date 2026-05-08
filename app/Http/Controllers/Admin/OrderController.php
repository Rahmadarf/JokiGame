<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Game;
use App\Models\Order;
use App\Models\Worker;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class OrderController extends Controller
{
    public function index(Request $request)
    {
        $orders = Order::with(['game', 'worker.user', 'admin'])
            ->when($request->status, fn ($q) => $q->where('status', $request->status))
            ->when($request->game_id, fn ($q) => $q->where('game_id', $request->game_id))
            ->when($request->search, fn ($q) => $q->where('customer_name', 'like', "%{$request->search}%"))
            ->orderBy('created_at', 'desc')
            ->paginate(10)
            ->withQueryString();

        $games = Game::where('is_active', true)->orderBy('name')->get();
        $workers = Worker::with('user')->where('status', 'active')->get();

        return Inertia::render('admin/orders/index', [
            'orders' => $orders,
            'games' => $games,
            'workers' => $workers,
            'filters' => $request->only(['search', 'status', 'game_id']),
        ]);
    }

    public function create()
    {
        $games = Game::where('is_active', true)->orderBy('name')->get();
        $workers = Worker::with('user')->where('status', 'active')->get();
        return Inertia::render('admin/orders/create', [
            'games' => $games,
            'workers' => $workers,
        ]);
    }

    public function show(Order $order)
    {
        $order->load(['game', 'worker.user', 'admin']);
        return Inertia::render('admin/orders/show', ['order' => $order]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'game_id' => ['required', 'exists:games,id'],
            'worker_id' => ['nullable', 'exists:workers,id'],
            'customer_name' => ['required', 'string', 'max:255'],
            'customer_phone' => ['nullable', 'string', 'max:20'],
            'current_rank' => ['nullable', 'string', 'max:100'],
            'target_rank' => ['required', 'string', 'max:100'],
            'price' => ['required', 'numeric', 'min:0'],
            'worker_commission' => ['nullable', 'numeric', 'min:0'],
            'notes' => ['nullable', 'string'],
            'deadline' => ['nullable', 'date'],
        ]);

        $validated['admin_id'] = $request->user()->id;
        $validated['status'] = $validated['worker_id'] ? 'in_progress' : 'pending';

        Order::create($validated);

        return redirect()->route('admin.orders.index')->with('success', 'Order berhasil ditambahkan.');
    }

    public function update(Request $request, Order $order)
    {
        $validated = $request->validate([
            'game_id' => ['required', 'exists:games,id'],
            'worker_id' => ['nullable'],
            'customer_name' => ['required', 'string', 'max:255'],
            'customer_phone' => ['nullable', 'string', 'max:20'],
            'current_rank' => ['nullable', 'string', 'max:100'],
            'target_rank' => ['required', 'string', 'max:100'],
            'price' => ['required', 'numeric', 'min:0'],
            'worker_commission' => ['nullable', 'numeric', 'min:0'],
            'notes' => ['nullable', 'string'],
            'deadline' => ['nullable', 'date'],
            'status' => ['required', 'in:pending,in_progress,completed,cancelled'],
        ]);

        $oldStatus = $order->status;
        $order->update($validated);

        // Auto-complete: add commission to worker balance
        if ($validated['status'] === 'completed' && $oldStatus !== 'completed') {
            if ($order->worker_id && $order->worker_commission > 0) {
                $order->worker->addBalance((float) $order->worker_commission);
            }
            $order->update(['completed_at' => now()]);
        }

        return redirect()->route('admin.orders.index')->with('success', 'Order berhasil diupdate.');
    }

    public function edit(Order $order)
    {
        $order->load(['game', 'worker.user']);
        $games = Game::where('is_active', true)->orderBy('name')->get();
        $workers = Worker::with('user')->where('status', 'active')->get();
        return Inertia::render('admin/orders/edit', [
            'order' => $order,
            'games' => $games,
            'workers' => $workers,
        ]);
    }

    public function destroy(Order $order)
    {
        $order->delete();

        return redirect()->route('admin.orders.index')->with('success', 'Order berhasil dihapus.');
    }
}
