<?php

namespace App\Http\Controllers\Worker;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\Request;
use Inertia\Inertia;

class OrderController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        $worker = $user->worker;

        if (!$worker) {
            return redirect()->route('login');
        }

        $orders = Order::with(['game'])
            ->where('worker_id', $worker->id)
            ->when($request->status, fn ($q) => $q->where('status', $request->status))
            ->orderBy('created_at', 'desc')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('worker/orders/index', [
            'orders' => $orders,
            'filters' => $request->only(['status']),
        ]);
    }

    public function show(Order $order)
    {
        $user = request()->user();
        $worker = $user->worker;

        if (!$worker || $order->worker_id !== $worker->id) {
            abort(403);
        }

        $order->load(['game']);

        return Inertia::render('worker/orders/show', [
            'order' => $order,
        ]);
    }

    public function updateStatus(Request $request, Order $order)
    {
        $user = $request->user();
        $worker = $user->worker;

        if (!$worker || $order->worker_id !== $worker->id) {
            abort(403);
        }

        $validated = $request->validate([
            'status' => ['required', 'in:pending,in_progress,completed,cancelled'],
            'notes' => ['nullable', 'string'],
        ]);

        $oldStatus = $order->status;
        $order->update($validated);

        if ($validated['status'] === 'completed' && $oldStatus !== 'completed') {
            $order->update(['completed_at' => now()]);
            if ($order->worker_commission > 0) {
                $order->worker->addBalance((float) $order->worker_commission);
            }
        }

        return back()->with('success', 'Status order berhasil diupdate.');
    }
}