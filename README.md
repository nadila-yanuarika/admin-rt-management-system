# Admin RT Management System

Aplikasi administrasi perumahan berbasis Laravel dan React untuk mengelola data penghuni, rumah, pembayaran iuran, pengeluaran, dan laporan keuangan.

---

# Struktur Project

```text
MANAJEMEN-RT
├── backend
└── frontend
```

---

# Teknologi

- Backend : Laravel 12
- Frontend : React + Vite
- Database : MySQL

---

# Persyaratan Sistem

Pastikan perangkat telah terpasang:

- PHP >= 8.2
- Composer
- Node.js >= 20
- MySQL
- Git

---

# Instalasi Backend

Masuk ke folder backend:

```bash
cd backend
```

Install dependency:

```bash
composer install
```

Copy file environment:

```bash
cp .env.example .env
```

Generate application key:

```bash
php artisan key:generate
```

---

# Konfigurasi Database

Buat database baru:

```sql
CREATE DATABASE rt_management;
```

Import file database:

```text
backend/database/rt_management.sql
```

Atur konfigurasi database pada file `.env`:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=rt_management
DB_USERNAME=root
DB_PASSWORD=
```

---

# Menjalankan Backend

Buat symbolic link untuk file upload:

```bash
php artisan storage:link
```

Jalankan server:

```bash
php artisan serve
```

Backend berjalan pada:

```text
http://127.0.0.1:8000
```

---

# Instalasi Frontend

Masuk ke folder frontend:

```bash
cd frontend
```

Install dependency:

```bash
npm install
```

Jalankan aplikasi:

```bash
npm run dev
```

Frontend berjalan pada:

```text
http://localhost:5173
```

---

# Akun Demo

```text
Email    : admin@gmail.com
Password : admin123
```

---

# Fitur Aplikasi

- Dashboard
- Manajemen Penghuni
- Manajemen Rumah
- Riwayat Penghuni Rumah
- Pembayaran Iuran
- Pengeluaran
- Laporan Keuangan
- Grafik Pemasukan dan Pengeluaran
- Export PDF

---

# Catatan

- Backend dan frontend dijalankan secara terpisah.
- Database yang digunakan pada demo aplikasi berada pada file:

```text
backend/database/rt_management.sql
```

- Pastikan database telah di-import sebelum menjalankan aplikasi.