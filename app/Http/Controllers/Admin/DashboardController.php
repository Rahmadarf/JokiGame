<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\User;
use App\Models\Worker;
use App\Models\Withdrawal;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $stats = [
            'total_workers' => Worker::count(),
            'active_workers' => Worker::where('status', 'active')->count(),
            'total_orders' => Order::count(),
            'pending_orders' => Order::where('status', 'pending')->count(),
            'in_progress_orders' => Order::where('status', 'in_progress')->count(),
            'completed_orders' => Order::where('status', 'completed')->count(),
            'cancelled_orders' => Order::where('status', 'cancelled')->count(),
            'total_revenue' => Order::where('status', 'completed')->sum('price'),
            'total_commission' => Order::where('status', 'completed')->sum('worker_commission'),
            'pending_withdrawals' => Withdrawal::where('status', 'pending')->count(),
            'total_withdrawals_pending' => Withdrawal::where('status', 'pending')->sum('amount'),
            'workers_balance' => Worker::sum('balance'),
        ];

        $recentOrders = Order::with(['game', 'worker.user'])
            ->orderBy('created_at', 'desc')
            ->limit(10)
            ->get();

        $recentWithdrawals = Withdrawal::with(['worker.user'])
            ->where('status', 'pending')
            ->orderBy('created_at', 'desc')
            ->limit(5)
            ->get();

        return Inertia::render('admin/dashboard', [
            'stats' => $stats,
            'recentOrders' => $recentOrders,
            'recentWithdrawals' => $recentWithdrawals,
        ]);
    }
}
