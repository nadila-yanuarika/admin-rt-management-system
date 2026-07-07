<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Rumah;
use Illuminate\Http\Request;

class RumahController extends Controller
{
    public function index()
    {
        return Rumah::with([
            'penghuniAktif.penghuni',
            'rumahPenghunis.penghuni',
            'pembayarans'
        ])
            ->orderBy('id')
            ->get();
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'nomor_rumah' => 'required|unique:rumahs',
            'status_rumah' => 'required'
        ]);

        return Rumah::create($data);
    }

    public function show(string $id)
    {
        return Rumah::findOrFail($id);
    }

    public function update(Request $request, string $id)
    {
        $rumah = Rumah::findOrFail($id);

        $rumah->update($request->all());

        return $rumah;
    }

    public function destroy(string $id)
    {
        Rumah::destroy($id);

        return response()->json([
            'message' => 'Rumah berhasil dihapus'
        ]);
    }
}
