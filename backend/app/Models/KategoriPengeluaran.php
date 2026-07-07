<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class KategoriPengeluaran extends Model
{
    protected $fillable = [
        'nama_kategori'
    ];

    public function pengeluarans()
    {
        return $this->hasMany(Pengeluaran::class);
    }
}
