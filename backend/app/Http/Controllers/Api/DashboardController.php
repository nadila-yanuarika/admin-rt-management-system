<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Rumah;
use App\Models\Penghuni;
use App\Models\Pembayaran;
use App\Models\Pengeluaran;

class DashboardController extends Controller
{
    public function summary()
    {
        $totalRumah = Rumah::count();

        $dihuni = Rumah::whereHas(
            'penghuniAktif'
        )->count();

        $kosong =
            $totalRumah - $dihuni;

        $totalPenghuni =
            Penghuni::count();

        $bulan = now()->month;
        $tahun = now()->year;

        $pemasukan = Pembayaran::where(
            'status',
            'lunas'
        )
            ->whereNotNull(
                'tanggal_bayar'
            )
            ->whereMonth(
                'tanggal_bayar',
                $bulan
            )
            ->whereYear(
                'tanggal_bayar',
                $tahun
            )
            ->sum('total');

        $pengeluaran =
            Pengeluaran::whereMonth(
                'tanggal',
                $bulan
            )
            ->whereYear(
                'tanggal',
                $tahun
            )
            ->sum('nominal');

        $saldo =
            $pemasukan -
            $pengeluaran;

        $belumLunas =
            Pembayaran::where(
                'status',
                'belum_bayar'
            )->count();

        return response()->json([
            'total_rumah' =>
            $totalRumah,

            'dihuni' =>
            $dihuni,

            'kosong' =>
            $kosong,

            'total_penghuni' =>
            $totalPenghuni,

            'pemasukan' =>
            $pemasukan,

            'pengeluaran' =>
            $pengeluaran,

            'saldo' =>
            $saldo,

            'belum_bayar' =>
            $belumLunas,
        ]);
    }

    public function chart()
    {
        $tahun = request('tahun', now()->year);

        $months = [
            "Jan",
            "Feb",
            "Mar",
            "Apr",
            "Mei",
            "Jun",
            "Jul",
            "Agu",
            "Sep",
            "Okt",
            "Nov",
            "Des",
        ];

        $data = [];

        for ($i = 1; $i <= 12; $i++) {
            $income = Pembayaran::where(
                'status',
                'lunas'
            )
                ->whereNotNull(
                    'tanggal_bayar'
                )
                ->whereMonth(
                    'tanggal_bayar',
                    $i
                )
                ->whereYear(
                    'tanggal_bayar',
                    $tahun
                )
                ->sum('total');

            $expense = Pengeluaran::whereMonth(
                'tanggal',
                $i
            )
                ->whereYear(
                    'tanggal',
                    $tahun
                )
                ->sum('nominal');

            $data[] = [
                'month' => $months[$i - 1],
                'income' => $income,
                'expense' => $expense,
            ];
        }

        return response()->json($data);
    }

    public function pendingBills()
    {
        return Pembayaran::with([
            'rumah',
            'penghuni'
        ])
            ->where(
                'status',
                'belum_bayar'
            )
            ->latest()
            ->take(10)
            ->get();
    }

    public function recentPayments()
    {
        return Pembayaran::with([
            'rumah',
            'penghuni'
        ])
            ->latest()
            ->take(6)
            ->get();
    }
}
