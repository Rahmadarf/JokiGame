<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Worker;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class WorkerController extends Controller
{
    public function index(Request $request)
    {
        $workers = Worker::with(['user', 'games'])
            ->when($request->search, fn ($q) => $q->whereHas('user', fn ($uq) => $uq->where('name', 'like', "%{$request->search}%")))
            ->when($request->status, fn ($q) => $q->where('status', $request->status))
            ->orderBy('created_at', 'desc')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('admin/workers/index', [
            'workers' => $workers,
            'filters' => $request->only(['search', 'status']),
        ]);
    }

    public function create()
    {
        return Inertia::render('admin/workers/create');
    }

    public function show(Worker $worker)
    {
        $worker->load(['user', 'games']);
        return Inertia::render('admin/workers/show', ['worker' => $worker]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'unique:users,email'],
            'password' => ['required', 'min:6'],
            'phone' => ['nullable', 'string', 'max:20'],
            'bio' => ['nullable', 'string'],
        ]);

        DB::transaction(function () use ($validated, $request) {
            $user = User::create([
                'name' => $validated['name'],
                'email' => $validated['email'],
                'password' => Hash::make($validated['password']),
                'role' => 'worker',
                'phone' => $validated['phone'] ?? null,
            ]);

            $worker = Worker::create([
                'user_id' => $user->id,
                'phone' => $validated['phone'] ?? null,
                'bio' => $validated['bio'] ?? null,
                'balance' => 0,
                'status' => 'active',
            ]);

            if ($request->has('game_ids')) {
                $worker->games()->attach($request->game_ids);
            }
        });

        return redirect()->route('admin.workers.index')->with('success', 'Worker berhasil ditambahkan.');
    }

    public function edit(Worker $worker)
    {
        $worker->load(['user', 'games']);

        return Inertia::render('admin/workers/edit', [
            'worker' => $worker,
        ]);
    }

    public function update(Request $request, Worker $worker)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'unique:users,email,' . $worker->user_id],
            'phone' => ['nullable', 'string', 'max:20'],
            'bio' => ['nullable', 'string'],
            'status' => ['required', 'in:active,inactive,suspended'],
            'password' => ['nullable', 'min:6'],
        ]);

        DB::transaction(function () use ($validated, $request, $worker) {
            $user = $worker->user;
            $user->update([
                'name' => $validated['name'],
                'email' => $validated['email'],
                'phone' => $validated['phone'] ?? null,
            ]);

            if (!empty($validated['password'])) {
                $user->update(['password' => Hash::make($validated['password'])]);
            }

            $worker->update([
                'phone' => $validated['phone'] ?? null,
                'bio' => $validated['bio'] ?? null,
                'status' => $validated['status'],
            ]);

            if ($request->has('game_ids')) {
                $worker->games()->sync($request->game_ids);
            }
        });

        return redirect()->route('admin.workers.index')->with('success', 'Worker berhasil diupdate.');
    }

    public function destroy(Worker $worker)
    {
        $worker->delete();

        return redirect()->route('admin.workers.index')->with('success', 'Worker berhasil dihapus.');
    }
}
