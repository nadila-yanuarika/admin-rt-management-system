<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Rumah extends Model
{
    protected $fillable = [
        'nomor_rumah',
        'status_rumah'
    ];

    public function rumahPenghunis()
    {
        return $this->hasMany(RumahPenghuni::class);
    }

    public function pembayarans()
    {
        return $this->hasMany(
            Pembayaran::class,
            'rumah_id'
        );
    }

    public function penghuniAktif()
    {
        return $this->hasOne(
            RumahPenghuni::class
        )->where(
            'is_active',
            true
        );
    }
}
