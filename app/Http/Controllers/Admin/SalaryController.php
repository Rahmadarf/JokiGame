<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Salary;
use App\Models\Worker;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SalaryController extends Controller
{
    public function index(Request $request)
    {
        $salaries = Salary::with(['worker.user', 'admin'])
            ->when($request->worker_id, fn ($q) => $q->where('worker_id', $request->worker_id))
            ->orderBy('paid_at', 'desc')
            ->paginate(10)
            ->withQueryString();

        $workers = Worker::with('user')->where('status', 'active')->get();

        return Inertia::render('admin/salaries/index', [
            'salaries' => $salaries,
            'workers' => $workers,
            'filters' => $request->only(['worker_id']),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'worker_id' => ['required', 'exists:workers,id'],
            'amount' => ['required', 'numeric', 'min:1000'],
            'period' => ['required', 'string', 'max:100'],
            'notes' => ['nullable', 'string'],
        ]);

        $validated['admin_id'] = $request->user()->id;
        $validated['paid_at'] = now();

        Salary::create($validated);

        return redirect()->route('admin.salaries.index')->with('success', 'Salary berhasil dibayarkan.');
    }
}
