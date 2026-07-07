<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Penghuni extends Model
{
    protected $fillable = [
        'nama_lengkap',
        'foto_ktp',
        'status_penghuni',
        'nomor_telepon',
        'status_menikah'
    ];

    protected $casts = [
        'status_menikah' => 'boolean',
    ];

    public function rumahPenghunis()
    {
        return $this->hasMany(RumahPenghuni::class);
    }

    public function pembayarans()
    {
        return $this->hasMany(Pembayaran::class);
    }

    public function rumahAktif()
    {
        return $this->hasOne(RumahPenghuni::class)
            ->where('is_active', true);
    }
}
