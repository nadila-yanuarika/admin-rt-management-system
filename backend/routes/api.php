<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\PenghuniController;
use App\Http\Controllers\Api\RumahController;
use App\Http\Controllers\Api\RumahPenghuniController;
use App\Http\Controllers\Api\PembayaranController;
use App\Http\Controllers\Api\PengeluaranController;
use App\Http\Controllers\Api\KategoriPengeluaranController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\LaporanController;


Route::post(
    'register',
    [AuthController::class, 'register']
);

Route::post(
    'login',
    [AuthController::class, 'login']
);

Route::middleware('auth:sanctum')
    ->group(function () {

        Route::get(
            'me',
            [AuthController::class, 'me']
        );

        Route::post(
            'logout',
            [AuthController::class, 'logout']
        );
    });

Route::apiResource('penghunis', PenghuniController::class);
Route::apiResource('rumahs', RumahController::class);
Route::apiResource('rumah-penghunis', RumahPenghuniController::class);
Route::apiResource('pembayarans', PembayaranController::class);
Route::apiResource('pengeluarans', PengeluaranController::class);
Route::apiResource('kategori-pengeluarans', KategoriPengeluaranController::class);
Route::get('/laporan/summary', [LaporanController::class, 'summary']);
Route::get('/laporan/chart', [LaporanController::class, 'chart']);
Route::get('/laporan/categories', [LaporanController::class, 'categories']);
Route::get('/laporan/monthly', [LaporanController::class, 'monthly']);
Route::get(
    '/dashboard/summary',
    [DashboardController::class, 'summary']
);
Route::get(
    '/dashboard/chart',
    [DashboardController::class, 'chart']
);
Route::get(
    '/dashboard/pending-bills',
    [DashboardController::class, 'pendingBills']
);
Route::get(
    '/dashboard/recent-payments',
    [DashboardController::class, 'recentPayments']
);
