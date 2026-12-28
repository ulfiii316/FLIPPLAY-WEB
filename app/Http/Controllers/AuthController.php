<?php

namespace App\Http\Controllers;

use App\Http\Requests\LoginRequest;
use App\Http\Requests\RegisterRequest;
use App\Models\User;
use Illuminate\Http\JsonResponse;

class AuthController extends Controller
{
    public function register(RegisterRequest $request): JsonResponse
    {
        // Role tidak diambil dari request: pendaftar baru selalu "user"
        $user = User::create($request->validated());

        return response()->json([
            'message' => 'Registrasi berhasil. Silakan login.',
            'user' => $this->profile($user->refresh()),
        ], 201);
    }

    public function login(LoginRequest $request): JsonResponse
    {
        $token = auth('api')->attempt($request->validated());

        if (! $token) {
            return response()->json(['message' => 'Email atau password salah.'], 401);
        }

        return response()->json([
            'message' => 'Login berhasil.',
            'user' => $this->profile(auth('api')->user()),
            'token' => $token,
        ]);
    }

    public function me(): JsonResponse
    {
        return response()->json(['user' => $this->profile(auth('api')->user())]);
    }

    public function logout(): JsonResponse
    {
        // Token masuk blacklist, jadi tidak bisa dipakai lagi walaupun belum kedaluwarsa
        auth('api')->logout();

        return response()->json(['message' => 'Logout berhasil.']);
    }

    private function profile(User $user): array
    {
        return $user->only(['id', 'name', 'email', 'role']);
    }
}
