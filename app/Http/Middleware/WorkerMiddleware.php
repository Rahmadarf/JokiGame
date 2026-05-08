<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class WorkerMiddleware
{
    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        if (!$user || !$user->isWorker()) {
            if ($user?->isAdmin()) {
                return redirect()->route('admin.dashboard');
            }
            return redirect()->route('login')->with('error', 'Akses ditolak. Anda bukan worker.');
        }

        // Ensure user has a corresponding Worker record
        if (!$user->worker) {
            return redirect()->route('login')->with('error', 'Akses ditolak. Worker profile tidak ditemukan.');
        }

        return $next($request);
    }
}