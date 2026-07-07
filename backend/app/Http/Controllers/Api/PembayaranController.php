<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Pembayaran;
use Illuminate\Http\Request;

class PembayaranController extends Controller
{
    public function index()
    {
        return Pembayaran::with([
            'rumah',
            'penghuni'
        ])->latest()->get();
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'rumah_id' => 'required',
            'penghuni_id' => 'required',
            'bulan' => 'required',
            'tahun' => 'required',
            'jumlah_bulan_kebersihan' => 'required|integer|min:1|max:12',
            'status' => 'required',
            'tanggal_bayar' => 'nullable|date'
        ]);

        $exists = Pembayaran::where(
            'rumah_id',
            $data['rumah_id']
        )
            ->where('bulan', $data['bulan'])
            ->where('tahun', $data['tahun'])
            ->exists();

        if ($exists) {
            return response()->json([
                'message' =>
                'Pembayaran bulan ini sudah ada.'
            ], 422);
        }

        $data['iuran_satpam'] = 100000;

        $data['iuran_kebersihan'] =
            15000 *
            $data['jumlah_bulan_kebersihan'];

        $data['total'] =
            $data['iuran_satpam'] +
            $data['iuran_kebersihan'];

        $data['tanggal_bayar'] =
            $data['status'] === 'belum_bayar'
            ? null
            : $data['tanggal_bayar'];

        return Pembayaran::create($data);
    }

    public function show(string $id)
    {
        return Pembayaran::with([
            'rumah',
            'penghuni'
        ])->findOrFail($id);
    }

    public function update(Request $request, string $id)
    {
        $pembayaran = Pembayaran::findOrFail($id);

        $data = $request->validate([
            'status' => 'nullable',
            'tanggal_bayar' => 'nullable|date',
            'bulan' => 'nullable',
            'tahun' => 'nullable',
        ]);

        if (
            isset($data['status']) &&
            $data['status'] === 'belum_bayar'
        ) {
            $data['tanggal_bayar'] = null;
        }

        $pembayaran->update($data);

        return $pembayaran;
    }

    public function destroy(string $id)
    {
        Pembayaran::destroy($id);

        return response()->json([
            'message' => 'Pembayaran berhasil dihapus'
        ]);
    }
}
