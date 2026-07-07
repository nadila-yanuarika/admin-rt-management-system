<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Pembayaran;
use App\Models\Pengeluaran;
use App\Models\KategoriPengeluaran;
use Illuminate\Http\Request;

class LaporanController extends Controller
{
    public function summary(Request $request)
    {
        $tahun =
            $request->tahun ??
            now()->year;

        $pemasukan = Pembayaran::where(
            'status',
            'lunas'
        )
            ->whereNotNull(
                'tanggal_bayar'
            )
            ->whereYear(
                'tanggal_bayar',
                $tahun
            )
            ->sum('total');

        $pengeluaran = Pengeluaran::whereYear(
            'tanggal',
            $tahun
        )->sum('nominal');

        $saldo =
            $pemasukan -
            $pengeluaran;

        $rasio =
            $pemasukan > 0
            ? round(
                ($saldo / $pemasukan) *
                    100
            )
            : 0;

        return response()->json([
            'pemasukan' => $pemasukan,
            'pengeluaran' => $pengeluaran,
            'saldo' => $saldo,
            'rasio' => $rasio,
        ]);
    }

    public function chart(Request $request)
    {
        $tahun = $request->tahun ?? now()->year;

        $bulan = [
            'Jan',
            'Feb',
            'Mar',
            'Apr',
            'Mei',
            'Jun',
            'Jul',
            'Agu',
            'Sep',
            'Okt',
            'Nov',
            'Des'
        ];

        $data = [];

        for ($i = 1; $i <= 12; $i++) {
            $income = Pembayaran::whereNotNull(
                'tanggal_bayar'
            )
                ->whereYear(
                    'tanggal_bayar',
                    $tahun
                )
                ->whereMonth(
                    'tanggal_bayar',
                    $i
                )
                ->where(
                    'status',
                    'lunas'
                )
                ->sum('total');

            $expense = Pengeluaran::whereYear(
                'tanggal',
                $tahun
            )
                ->whereMonth('tanggal', $i)
                ->sum('nominal');

            $data[] = [
                'month' => $bulan[$i - 1],
                'income' => (float) $income,
                'expense' => (float) $expense,
            ];
        }

        return response()->json($data);
    }

    public function categories(Request $request)
    {
        $tahun = $request->tahun ?? now()->year;

        $data = KategoriPengeluaran::withSum(
            ['pengeluarans as total' => function ($query) use ($tahun) {
                $query->whereYear('tanggal', $tahun);
            }],
            'nominal'
        )->get();

        return $data->map(function ($item) {
            return [
                'name' => $item->nama_kategori,
                'value' => (float) ($item->total ?? 0),
            ];
        });
    }

    public function monthly(Request $request)
    {
        $tahun = $request->tahun ?? now()->year;

        $bulan = [
            'Jan',
            'Feb',
            'Mar',
            'Apr',
            'Mei',
            'Jun',
            'Jul',
            'Agu',
            'Sep',
            'Okt',
            'Nov',
            'Des'
        ];

        $data = [];

        for ($i = 1; $i <= 12; $i++) {
            $income = Pembayaran::whereNotNull(
                'tanggal_bayar'
            )
                ->whereYear(
                    'tanggal_bayar',
                    $tahun
                )
                ->whereMonth(
                    'tanggal_bayar',
                    $i
                )
                ->where(
                    'status',
                    'lunas'
                )
                ->sum('total');

            $expense = Pengeluaran::whereYear(
                'tanggal',
                $tahun
            )
                ->whereMonth('tanggal', $i)
                ->sum('nominal');

            $data[] = [
                'month' =>
                $bulan[$i - 1] .
                    ' ' .
                    $tahun,
                'income' => (float) $income,
                'expense' => (float) $expense,
                'saldo' =>
                (float) $income -
                    (float) $expense,
            ];
        }

        return response()->json($data);
    }
}
