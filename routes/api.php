<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\ContentController;
use App\Http\Controllers\CreatorContentController;
use Illuminate\Support\Facades\Route;

// Autentikasi
Route::prefix('auth')->group(function () {
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);

    Route::middleware('auth:api')->group(function () {
        Route::get('/me', [AuthController::class, 'me']);
        Route::post('/logout', [AuthController::class, 'logout']);
    });
});

// Konten publik
Route::get('/contents', [ContentController::class, 'index']);
Route::get('/contents/{content}', [ContentController::class, 'show']);

// Creator Studio: wajib login dan ber-role creator
Route::middleware(['auth:api', 'role:creator'])->prefix('creator')->group(function () {
    Route::get('/contents', [CreatorContentController::class, 'index']);
    Route::post('/contents', [CreatorContentController::class, 'store']);
    Route::patch('/contents/{content}', [CreatorContentController::class, 'update']);
    Route::delete('/contents/{content}', [CreatorContentController::class, 'destroy']);
});
