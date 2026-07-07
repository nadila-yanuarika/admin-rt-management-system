<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('pembayarans', function (Blueprint $table) {
            $table->id();

            $table->foreignId('rumah_id')
                ->constrained('rumahs')
                ->cascadeOnDelete();

            $table->foreignId('penghuni_id')
                ->constrained('penghunis')
                ->cascadeOnDelete();

            $table->tinyInteger('bulan');
            $table->year('tahun');

            $table->decimal('iuran_satpam', 12, 2)
                ->default(100000);

            $table->decimal('iuran_kebersihan', 12, 2)
                ->default(15000);

            $table->decimal('total', 12, 2);

            $table->enum('status', [
                'lunas',
                'sebagian',
                'belum_bayar'
            ])->default('belum_bayar');

            $table->date('tanggal_bayar')
                ->nullable();

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('pembayarans');
    }
};
