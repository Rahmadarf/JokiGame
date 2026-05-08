<?php

namespace App\Http\Controllers\Worker;

use App\Http\Controllers\Controller;
use App\Models\Withdrawal;
use Illuminate\Http\Request;
use Inertia\Inertia;

class WithdrawalController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        $worker = $user->worker;

        if (!$worker) {
            return redirect()->route('login');
        }

        $withdrawals = Withdrawal::where('worker_id', $worker->id)
            ->when($request->status, fn ($q) => $q->where('status', $request->status))
            ->orderBy('created_at', 'desc')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('worker/withdrawals/index', [
            'worker' => $worker,
            'withdrawals' => $withdrawals,
            'filters' => $request->only(['status']),
        ]);
    }

    public function store(Request $request)
    {
        $user = $request->user();
        $worker = $user->worker;

        if (!$worker) {
            return redirect()->route('login');
        }

        $validated = $request->validate([
            'amount' => ['required', 'numeric', 'min:10000'],
            'method' => ['required', 'in:bank_transfer,e_wallet,pulse'],
            'account_number' => ['required', 'string', 'max:50'],
            'account_name' => ['required', 'string', 'max:100'],
        ]);

        if ($worker->balance < $validated['amount']) {
            return back()->with('error', 'Balance tidak mencukupi. Balance Anda: Rp ' . number_format($worker->balance, 0, ',', '.'));
        }

        $pendingAmount = Withdrawal::where('worker_id', $worker->id)
            ->where('status', 'pending')
            ->sum('amount');

        if (($pendingAmount + $validated['amount']) > $worker->balance) {
            return back()->with('error', 'Total withdrawal pending melebihi balance Anda.');
        }

        Withdrawal::create([
            'worker_id' => $worker->id,
            'amount' => $validated['amount'],
            'method' => $validated['method'],
            'account_number' => $validated['account_number'],
            'account_name' => $validated['account_name'],
            'status' => 'pending',
        ]);

        return redirect()->route('worker.withdrawals.index')->with('success', 'Permintaan withdrawal berhasil diajukan.');
    }
}