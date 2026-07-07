<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Penghuni;
use Illuminate\Http\Request;

class PenghuniController extends Controller
{
    public function index()
    {
        $penghunis = Penghuni::with([
            'rumahAktif.rumah'
        ])->latest()->get();

        return response()->json($penghunis);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'nama_lengkap' => 'required',
            'status_penghuni' => 'required',
            'nomor_telepon' => 'required',
            'status_menikah' => 'required|boolean',
            'foto_ktp' => 'nullable|image|max:10240'
        ]);

        if ($request->hasFile('foto_ktp')) {
            $data['foto_ktp'] =
                $request->file('foto_ktp')
                ->store('ktp', 'public');
        }

        return Penghuni::create($data);
    }

    public function show(string $id)
    {
        return Penghuni::with([
            'rumahAktif.rumah'
        ])->findOrFail($id);
    }

    public function update(Request $request, string $id)
    {
        $penghuni = Penghuni::findOrFail($id);

        $data = $request->validate([
            'nama_lengkap' => 'sometimes',
            'status_penghuni' => 'sometimes',
            'nomor_telepon' => 'sometimes',
            'status_menikah' => 'sometimes|boolean',
            'foto_ktp' => 'nullable|image|max:10240'
        ]);

        if ($request->hasFile('foto_ktp')) {
            $data['foto_ktp'] =
                $request->file('foto_ktp')
                ->store('ktp', 'public');
        }

        $penghuni->update($data);

        return $penghuni;
    }

    public function destroy(string $id)
    {
        Penghuni::destroy($id);

        return response()->json([
            'message' => 'Berhasil dihapus'
        ]);
    }
}
