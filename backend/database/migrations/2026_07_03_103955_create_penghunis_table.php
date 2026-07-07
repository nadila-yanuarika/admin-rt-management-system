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
        Schema::create('penghunis', function (Blueprint $table) {
            $table->id();
            $table->string('nama_lengkap');
            $table->string('foto_ktp')->nullable();
            $table->enum('status_penghuni', ['tetap', 'kontrak']);
            $table->string('nomor_telepon', 20);
            $table->boolean('status_menikah')->default(false);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::table('penghunis', function (Blueprint $table) {
            $table->dropColumn('foto_ktp');
        });
    }
};
