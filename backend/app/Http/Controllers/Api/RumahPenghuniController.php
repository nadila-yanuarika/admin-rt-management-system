<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\RumahPenghuni;
use Illuminate\Http\Request;

class RumahPenghuniController extends Controller
{
    public function index()
    {
        return RumahPenghuni::with([
            'rumah',
            'penghuni'
        ])->latest()->get();
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'rumah_id' => 'required|exists:rumahs,id',
            'penghuni_id' => 'required|exists:penghunis,id',
            'tanggal_masuk' => 'required|date',
            'tanggal_keluar' => 'nullable|date',
            'is_active' => 'required|boolean'
        ]);

        $existing = RumahPenghuni::where(
            'rumah_id',
            $data['rumah_id']
        )
            ->where('is_active', true)
            ->first();

        if ($existing) {
            return response()->json([
                'message' =>
                'Rumah ini sudah memiliki penghuni aktif.'
            ], 422);
        }

        $rumahPenghuni = RumahPenghuni::create($data);

        $rumahPenghuni->rumah->update([
            'status_rumah' => 'dihuni'
        ]);

        return response()->json(
            $rumahPenghuni->load([
                'rumah',
                'penghuni'
            ]),
            201
        );
    }

    public function show(string $id)
    {
        return RumahPenghuni::with([
            'rumah',
            'penghuni'
        ])->findOrFail($id);
    }

    public function update(Request $request, string $id)
    {
        $rumahPenghuni = RumahPenghuni::findOrFail($id);

        $data = $request->validate([
            'rumah_id' => 'sometimes|exists:rumahs,id',
            'penghuni_id' => 'sometimes|exists:penghunis,id',
            'tanggal_masuk' => 'sometimes|date',
            'tanggal_keluar' => 'nullable|date',
            'is_active' => 'sometimes|boolean'
        ]);

        $rumahIdLama = $rumahPenghuni->rumah_id;

        $rumahPenghuni->update($data);

        $masihAdaPenghuni = RumahPenghuni::where(
            'rumah_id',
            $rumahIdLama
        )
            ->where('is_active', true)
            ->exists();

        $rumahPenghuni->rumah()
            ->withoutGlobalScopes()
            ->first()
            ->update([
                'status_rumah' =>
                $masihAdaPenghuni
                    ? 'dihuni'
                    : 'tidak_dihuni'
            ]);

        return response()->json(
            $rumahPenghuni->load([
                'rumah',
                'penghuni'
            ])
        );
    }

    public function destroy(string $id)
    {
        $rumahPenghuni = RumahPenghuni::findOrFail($id);

        $rumahPenghuni->delete();

        return response()->json([
            'message' => 'Riwayat penghuni berhasil dihapus'
        ]);
    }
}
