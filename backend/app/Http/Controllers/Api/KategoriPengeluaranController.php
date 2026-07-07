<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\KategoriPengeluaran;
use Illuminate\Http\Request;

class KategoriPengeluaranController extends Controller
{
    public function index()
    {
        return KategoriPengeluaran::all();
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'nama_kategori' => 'required'
        ]);

        return KategoriPengeluaran::create($data);
    }

    public function show(string $id)
    {
        return KategoriPengeluaran::findOrFail($id);
    }

    public function update(Request $request, string $id)
    {
        $kategori = KategoriPengeluaran::findOrFail($id);

        $kategori->update($request->all());

        return $kategori;
    }

    public function destroy(string $id)
    {
        KategoriPengeluaran::destroy($id);

        return response()->json([
            'message' => 'Kategori berhasil dihapus'
        ]);
    }
}
