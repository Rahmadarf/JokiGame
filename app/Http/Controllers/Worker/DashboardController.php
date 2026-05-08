<?php

namespace App\Http\Controllers\Worker;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Withdrawal;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        $worker = $user->worker;

        if (!$worker) {
            return redirect()->route('login');
        }

        $stats = [
            'balance' => $worker->balance,
            'total_orders' => Order::where('worker_id', $worker->id)->count(),
            'completed_orders' => Order::where('worker_id', $worker->id)->where('status', 'completed')->count(),
            'in_progress_orders' => Order::where('worker_id', $worker->id)->where('status', 'in_progress')->count(),
            'pending_orders' => Order::where('worker_id', $worker->id)->where('status', 'pending')->count(),
            'total_earnings' => Order::where('worker_id', $worker->id)->where('status', 'completed')->sum('worker_commission'),
            'pending_withdrawals' => Withdrawal::where('worker_id', $worker->id)->where('status', 'pending')->count(),
            'total_withdrawals' => Withdrawal::where('worker_id', $worker->id)->where('status', 'approved')->sum('amount'),
        ];

        $recentOrders = Order::with(['game'])
            ->where('worker_id', $worker->id)
            ->orderBy('created_at', 'desc')
            ->limit(5)
            ->get();

        return Inertia::render('worker/dashboard', [
            'worker' => $worker->load('games'),
            'stats' => $stats,
            'recentOrders' => $recentOrders,
        ]);
    }
}