<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Pengeluaran;
use Illuminate\Http\Request;

class PengeluaranController extends Controller
{
    public function index()
    {
        return Pengeluaran::with('kategori')->latest()->get();
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'kategori_pengeluaran_id' => 'required',
            'tanggal' => 'required',
            'keterangan' => 'required',
            'nominal' => 'required'
        ]);

        return Pengeluaran::create($data);
    }

    public function show(string $id)
    {
        return Pengeluaran::with('kategori')->findOrFail($id);
    }

    public function update(Request $request, string $id)
    {
        $pengeluaran = Pengeluaran::findOrFail($id);

        $pengeluaran->update($request->all());

        return $pengeluaran;
    }

    public function destroy(string $id)
    {
        Pengeluaran::destroy($id);

        return response()->json([
            'message' => 'Pengeluaran berhasil dihapus'
        ]);
    }
}
