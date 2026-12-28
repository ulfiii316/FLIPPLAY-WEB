<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureRole
{
    /** Pemakaian di route: ->middleware('role:creator') */
    public function handle(Request $request, Closure $next, string ...$roles): Response
    {
        if (! in_array($request->user()?->role, $roles, true)) {
            return response()->json([
                'message' => 'Akses ditolak. Halaman ini hanya untuk '.implode(' atau ', $roles).'.',
            ], 403);
        }

        return $next($request);
    }
}
