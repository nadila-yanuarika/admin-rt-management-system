-- phpMyAdmin SQL Dump
-- version 6.0.0-dev+20251031.ff9df302b7
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Generation Time: Jul 07, 2026 at 03:18 PM
-- Server version: 8.4.3
-- PHP Version: 8.3.26

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `rt_management`
--

-- --------------------------------------------------------

--
-- Table structure for table `cache`
--

CREATE TABLE `cache` (
  `key` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `value` mediumtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiration` bigint NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `cache_locks`
--

CREATE TABLE `cache_locks` (
  `key` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `owner` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiration` bigint NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `failed_jobs`
--

CREATE TABLE `failed_jobs` (
  `id` bigint UNSIGNED NOT NULL,
  `uuid` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `connection` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `queue` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `exception` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `jobs`
--

CREATE TABLE `jobs` (
  `id` bigint UNSIGNED NOT NULL,
  `queue` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `attempts` smallint UNSIGNED NOT NULL,
  `reserved_at` int UNSIGNED DEFAULT NULL,
  `available_at` int UNSIGNED NOT NULL,
  `created_at` int UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `job_batches`
--

CREATE TABLE `job_batches` (
  `id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `total_jobs` int NOT NULL,
  `pending_jobs` int NOT NULL,
  `failed_jobs` int NOT NULL,
  `failed_job_ids` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `options` mediumtext COLLATE utf8mb4_unicode_ci,
  `cancelled_at` int DEFAULT NULL,
  `created_at` int NOT NULL,
  `finished_at` int DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `kategori_pengeluarans`
--

CREATE TABLE `kategori_pengeluarans` (
  `id` bigint UNSIGNED NOT NULL,
  `nama_kategori` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `kategori_pengeluarans`
--

INSERT INTO `kategori_pengeluarans` (`id`, `nama_kategori`, `created_at`, `updated_at`) VALUES
(1, 'Perbaikan Jalan', '2026-07-07 06:32:44', '2026-07-07 06:32:44'),
(2, 'Perbaikan Selokan', '2026-07-07 06:32:44', '2026-07-07 06:32:44'),
(3, 'Gaji Satpam', '2026-07-07 06:32:44', '2026-07-07 06:32:44'),
(4, 'Token Listrik', '2026-07-07 06:32:44', '2026-07-07 06:32:44'),
(5, 'Lainnya', '2026-07-07 06:32:44', '2026-07-07 06:32:44');

-- --------------------------------------------------------

--
-- Table structure for table `migrations`
--

CREATE TABLE `migrations` (
  `id` int UNSIGNED NOT NULL,
  `migration` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `batch` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '0001_01_01_000000_create_users_table', 1),
(2, '0001_01_01_000001_create_cache_table', 1),
(3, '0001_01_01_000002_create_jobs_table', 1),
(4, '2026_07_03_103955_create_penghunis_table', 1),
(5, '2026_07_03_104031_create_rumahs_table', 1),
(6, '2026_07_03_104038_create_rumah_penghunis_table', 1),
(7, '2026_07_03_104044_create_pembayarans_table', 1),
(8, '2026_07_03_104048_create_kategori_pengeluarans_table', 1),
(9, '2026_07_03_104049_create_pengeluarans_table', 1),
(10, '2026_07_03_120218_create_personal_access_tokens_table', 1),
(11, '2026_07_06_032222_add_jumlah_bulan_kebersihan_to_pembayarans_table', 1);

-- --------------------------------------------------------

--
-- Table structure for table `password_reset_tokens`
--

CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `token` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `pembayarans`
--

CREATE TABLE `pembayarans` (
  `id` bigint UNSIGNED NOT NULL,
  `rumah_id` bigint UNSIGNED NOT NULL,
  `penghuni_id` bigint UNSIGNED NOT NULL,
  `bulan` tinyint NOT NULL,
  `tahun` year NOT NULL,
  `iuran_satpam` decimal(12,2) NOT NULL DEFAULT '100000.00',
  `iuran_kebersihan` decimal(12,2) NOT NULL DEFAULT '15000.00',
  `total` decimal(12,2) NOT NULL,
  `status` enum('lunas','sebagian','belum_bayar') CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'belum_bayar',
  `tanggal_bayar` date DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `jumlah_bulan_kebersihan` int NOT NULL DEFAULT '1'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `pembayarans`
--

INSERT INTO `pembayarans` (`id`, `rumah_id`, `penghuni_id`, `bulan`, `tahun`, `iuran_satpam`, `iuran_kebersihan`, `total`, `status`, `tanggal_bayar`, `created_at`, `updated_at`, `jumlah_bulan_kebersihan`) VALUES
(1, 1, 1, 7, '2026', 100000.00, 90000.00, 190000.00, 'lunas', '2026-02-07', '2026-07-06 23:22:05', '2026-07-06 23:22:05', 6),
(2, 2, 2, 7, '2026', 100000.00, 90000.00, 190000.00, 'lunas', '2026-02-07', '2026-07-06 23:22:15', '2026-07-06 23:22:15', 6),
(3, 3, 3, 7, '2026', 100000.00, 15000.00, 115000.00, 'lunas', '2026-07-07', '2026-07-06 23:22:35', '2026-07-06 23:22:35', 1),
(4, 4, 4, 7, '2026', 100000.00, 75000.00, 175000.00, 'lunas', '2026-03-18', '2026-07-06 23:23:03', '2026-07-06 23:23:03', 5),
(5, 5, 5, 7, '2026', 100000.00, 75000.00, 175000.00, 'lunas', '2026-03-18', '2026-07-06 23:23:19', '2026-07-06 23:23:19', 5),
(6, 6, 6, 7, '2026', 100000.00, 60000.00, 160000.00, 'belum_bayar', NULL, '2026-07-06 23:23:44', '2026-07-06 23:23:44', 4),
(7, 7, 7, 7, '2026', 100000.00, 15000.00, 115000.00, 'belum_bayar', NULL, '2026-07-06 23:24:00', '2026-07-06 23:24:00', 1),
(8, 8, 8, 7, '2026', 100000.00, 60000.00, 160000.00, 'lunas', '2026-04-14', '2026-07-06 23:24:28', '2026-07-06 23:24:28', 4),
(9, 9, 9, 7, '2026', 100000.00, 15000.00, 115000.00, 'lunas', '2026-07-05', '2026-07-06 23:25:49', '2026-07-06 23:25:49', 1),
(10, 10, 10, 7, '2026', 100000.00, 60000.00, 160000.00, 'lunas', '2026-04-05', '2026-07-06 23:26:17', '2026-07-06 23:26:17', 4),
(11, 11, 11, 7, '2026', 100000.00, 60000.00, 160000.00, 'lunas', '2026-04-05', '2026-07-06 23:26:27', '2026-07-06 23:26:27', 4),
(12, 12, 12, 7, '2026', 100000.00, 15000.00, 115000.00, 'sebagian', '2026-07-05', '2026-07-06 23:29:43', '2026-07-06 23:29:43', 1),
(13, 13, 13, 7, '2026', 100000.00, 15000.00, 115000.00, 'lunas', '2026-07-05', '2026-07-06 23:30:09', '2026-07-06 23:30:09', 1),
(14, 14, 14, 7, '2026', 100000.00, 30000.00, 130000.00, 'lunas', '2026-06-05', '2026-07-06 23:30:27', '2026-07-06 23:30:27', 2),
(15, 15, 15, 7, '2026', 100000.00, 30000.00, 130000.00, 'lunas', '2026-06-11', '2026-07-06 23:30:36', '2026-07-06 23:30:36', 2);

-- --------------------------------------------------------

--
-- Table structure for table `pengeluarans`
--

CREATE TABLE `pengeluarans` (
  `id` bigint UNSIGNED NOT NULL,
  `kategori_pengeluaran_id` bigint UNSIGNED NOT NULL,
  `tanggal` date NOT NULL,
  `keterangan` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `nominal` decimal(12,2) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `pengeluarans`
--

INSERT INTO `pengeluarans` (`id`, `kategori_pengeluaran_id`, `tanggal`, `keterangan`, `nominal`, `created_at`, `updated_at`) VALUES
(1, 3, '2026-01-30', 'Gaji bulanan 2 orang satpam', 200000.00, '2026-07-06 23:33:13', '2026-07-06 23:33:13'),
(2, 4, '2026-02-19', 'Token lampu jalan & pos satpam', 250000.00, '2026-07-06 23:33:49', '2026-07-06 23:33:49'),
(4, 5, '2026-05-20', 'Kantong sampah & peralatan', 180000.00, '2026-07-06 23:35:10', '2026-07-06 23:35:10'),
(5, 3, '2026-06-11', 'Gaji bulanan 2 orang satpam', 200000.00, '2026-07-06 23:35:46', '2026-07-06 23:35:46'),
(6, 2, '2026-07-07', 'Bersih dan perbaiki selokan utama', 100000.00, '2026-07-06 23:36:27', '2026-07-06 23:36:27');

-- --------------------------------------------------------

--
-- Table structure for table `penghunis`
--

CREATE TABLE `penghunis` (
  `id` bigint UNSIGNED NOT NULL,
  `nama_lengkap` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `foto_ktp` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `status_penghuni` enum('tetap','kontrak') COLLATE utf8mb4_unicode_ci NOT NULL,
  `nomor_telepon` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL,
  `status_menikah` tinyint(1) NOT NULL DEFAULT '0',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `penghunis`
--

INSERT INTO `penghunis` (`id`, `nama_lengkap`, `foto_ktp`, `status_penghuni`, `nomor_telepon`, `status_menikah`, `created_at`, `updated_at`) VALUES
(1, 'Muhammad Jaehyun Adelard', 'ktp/JEDvAyJgMuN88PqwE42EMqxJvklHQYFNX0WikeCo.jpg', 'tetap', '081336833685', 1, '2026-07-06 23:07:14', '2026-07-06 23:07:14'),
(2, 'Na Jaemin', 'ktp/KG1Chr5ZMpNWz3cseQ0zWIjHTGHoKNkwwk2Bdao3.jpg', 'tetap', '089530405131', 0, '2026-07-06 23:08:02', '2026-07-06 23:08:02'),
(3, 'Mark Lee', 'ktp/x8L957OTZAr7znTs67Qlu2MlzCodcsFcTAvCbElO.jpg', 'kontrak', '08123456789', 0, '2026-07-06 23:08:30', '2026-07-06 23:08:30'),
(4, 'Teuku Ronald', 'ktp/ULuKNxesyG0w6tVaZgvhVBC1NjubpiGIt3nPmUCU.jpg', 'tetap', '081234567890', 1, '2026-07-06 23:09:02', '2026-07-06 23:09:02'),
(5, 'Supri Darfaezan', 'ktp/ZntOLfuX82xpbitt9vjKo5hLcyQQIAKounsCUPNz.jpg', 'tetap', '08123456789083', 0, '2026-07-06 23:10:02', '2026-07-06 23:10:02'),
(6, 'Kawaii', 'ktp/Os0P9KgpJhtexDi9wr9Cu5JwDYcn28pD2372Ocbq.jpg', 'tetap', '081336833685', 1, '2026-07-06 23:10:28', '2026-07-06 23:10:28'),
(7, 'Ngab Sunwoo', 'ktp/Ph4484OakazLoikE72bKUZixE5RDrvpTZ3fw37N4.jpg', 'kontrak', '0895366045913', 0, '2026-07-06 23:10:55', '2026-07-06 23:13:28'),
(8, 'Jungkook Rizki', 'ktp/xwk3EvqbQG8GKKOwYg74I3fXKYUohhaK0LsqWlAh.jpg', 'tetap', '0895366045913', 0, '2026-07-06 23:11:51', '2026-07-06 23:11:51'),
(9, 'Jennie Kim', 'ktp/BWhX9QUjdzYYi6qCnLkh0aRjUTKbArJDww6QoCpY.jpg', 'kontrak', '081230854011', 1, '2026-07-06 23:12:16', '2026-07-06 23:13:21'),
(10, 'Sojung Kim', 'ktp/54tDN5OdDX88XfUGTfrHrBVCFI1c5YFSKKTlOZ88.jpg', 'tetap', '089529912237', 0, '2026-07-06 23:12:45', '2026-07-06 23:12:45'),
(11, 'Yerin Jung', 'ktp/JHP9PUbKb6EKwrIliq31wQgHiuopyPMm4CR5ZZUF.jpg', 'tetap', '081350637150', 0, '2026-07-06 23:13:48', '2026-07-06 23:13:48'),
(12, 'Taeyong Aldrian', 'ktp/bYL4RRkAk6Vy4O16Kk58Sdigi20bpCnjGAIFNQkv.jpg', 'kontrak', '08123456789', 1, '2026-07-06 23:14:10', '2026-07-06 23:14:10'),
(13, 'Doyoung Hafiz Irawan', 'ktp/1XZyYQQlVAL5NoHcwjLbnLdaof195ZIhGd0pPN2R.jpg', 'kontrak', '089529912237', 0, '2026-07-06 23:14:52', '2026-07-06 23:14:52'),
(14, 'Siti Nuraisyah BT Andi', 'ktp/zOXinSCaJVM88bjpeHs852z8lJB9LKUgge9pqnO4.jpg', 'tetap', '081350637150', 1, '2026-07-06 23:15:11', '2026-07-06 23:15:11'),
(15, 'Jeni Lolo Poro', 'ktp/7ILkBl6tM1P9j7kwtUynpQHzHX9OpK01ual9rRgl.jpg', 'tetap', '081350637150', 0, '2026-07-06 23:15:38', '2026-07-06 23:15:38');

-- --------------------------------------------------------

--
-- Table structure for table `personal_access_tokens`
--

CREATE TABLE `personal_access_tokens` (
  `id` bigint UNSIGNED NOT NULL,
  `tokenable_type` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tokenable_id` bigint UNSIGNED NOT NULL,
  `name` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `token` varchar(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `abilities` text COLLATE utf8mb4_unicode_ci,
  `last_used_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `personal_access_tokens`
--

INSERT INTO `personal_access_tokens` (`id`, `tokenable_type`, `tokenable_id`, `name`, `token`, `abilities`, `last_used_at`, `expires_at`, `created_at`, `updated_at`) VALUES
(1, 'App\\Models\\User', 3, 'auth-token', '99e03f286b7f95a5ab1fab957bccf26093a641c9e0ff82fd40a0b350070f473d', '[\"*\"]', NULL, NULL, '2026-07-07 08:02:00', '2026-07-07 08:02:00'),
(2, 'App\\Models\\User', 3, 'auth-token', 'a0f412a652cf782bdce15161b0d4ecaf4213c715c1089cbf3c2f3a3242d0e80d', '[\"*\"]', NULL, NULL, '2026-07-07 08:02:09', '2026-07-07 08:02:09');

-- --------------------------------------------------------

--
-- Table structure for table `rumahs`
--

CREATE TABLE `rumahs` (
  `id` bigint UNSIGNED NOT NULL,
  `nomor_rumah` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `status_rumah` enum('dihuni','tidak_dihuni') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'tidak_dihuni',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `rumahs`
--

INSERT INTO `rumahs` (`id`, `nomor_rumah`, `status_rumah`, `created_at`, `updated_at`) VALUES
(1, 'A1', 'dihuni', '2026-07-06 23:15:56', '2026-07-06 23:17:55'),
(2, 'A2', 'dihuni', '2026-07-06 23:15:59', '2026-07-06 23:18:06'),
(3, 'A3', 'dihuni', '2026-07-06 23:16:02', '2026-07-06 23:18:20'),
(4, 'A4', 'dihuni', '2026-07-06 23:16:07', '2026-07-06 23:18:34'),
(5, 'A5', 'dihuni', '2026-07-06 23:16:10', '2026-07-06 23:18:43'),
(6, 'A6', 'dihuni', '2026-07-06 23:16:13', '2026-07-06 23:18:55'),
(7, 'A7', 'dihuni', '2026-07-06 23:16:16', '2026-07-06 23:19:02'),
(8, 'A8', 'dihuni', '2026-07-06 23:16:19', '2026-07-06 23:19:13'),
(9, 'A9', 'dihuni', '2026-07-06 23:16:24', '2026-07-06 23:19:24'),
(10, 'A10', 'dihuni', '2026-07-06 23:16:28', '2026-07-06 23:19:35'),
(11, 'A11', 'dihuni', '2026-07-06 23:16:31', '2026-07-06 23:19:48'),
(12, 'A12', 'dihuni', '2026-07-06 23:16:35', '2026-07-06 23:19:57'),
(13, 'A13', 'dihuni', '2026-07-06 23:16:38', '2026-07-06 23:20:08'),
(14, 'A14', 'dihuni', '2026-07-06 23:16:41', '2026-07-06 23:20:17'),
(15, 'A15', 'dihuni', '2026-07-06 23:16:45', '2026-07-06 23:20:26'),
(16, 'A16', 'tidak_dihuni', '2026-07-06 23:16:48', '2026-07-06 23:16:48'),
(17, 'A17', 'tidak_dihuni', '2026-07-06 23:16:51', '2026-07-06 23:16:51'),
(18, 'A18', 'tidak_dihuni', '2026-07-06 23:16:54', '2026-07-06 23:16:54'),
(19, 'A19', 'tidak_dihuni', '2026-07-06 23:16:57', '2026-07-06 23:16:57'),
(20, 'A20', 'tidak_dihuni', '2026-07-06 23:17:01', '2026-07-06 23:17:01');

-- --------------------------------------------------------

--
-- Table structure for table `rumah_penghunis`
--

CREATE TABLE `rumah_penghunis` (
  `id` bigint UNSIGNED NOT NULL,
  `rumah_id` bigint UNSIGNED NOT NULL,
  `penghuni_id` bigint UNSIGNED NOT NULL,
  `tanggal_masuk` date NOT NULL,
  `tanggal_keluar` date DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `rumah_penghunis`
--

INSERT INTO `rumah_penghunis` (`id`, `rumah_id`, `penghuni_id`, `tanggal_masuk`, `tanggal_keluar`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 1, 1, '2026-01-09', NULL, 1, '2026-07-06 23:17:55', '2026-07-06 23:17:55'),
(2, 2, 2, '2026-01-16', NULL, 1, '2026-07-06 23:18:06', '2026-07-06 23:18:06'),
(3, 3, 3, '2026-07-02', NULL, 1, '2026-07-06 23:18:20', '2026-07-06 23:18:20'),
(4, 4, 4, '2026-02-12', NULL, 1, '2026-07-06 23:18:34', '2026-07-06 23:18:34'),
(5, 5, 5, '2026-02-17', NULL, 1, '2026-07-06 23:18:43', '2026-07-06 23:18:43'),
(6, 6, 6, '2026-03-12', NULL, 1, '2026-07-06 23:18:55', '2026-07-06 23:18:55'),
(7, 7, 7, '2026-07-05', NULL, 1, '2026-07-06 23:19:02', '2026-07-06 23:19:02'),
(8, 8, 8, '2026-03-21', NULL, 1, '2026-07-06 23:19:13', '2026-07-06 23:19:13'),
(9, 9, 9, '2026-07-01', NULL, 1, '2026-07-06 23:19:24', '2026-07-06 23:19:24'),
(10, 10, 10, '2026-04-10', NULL, 1, '2026-07-06 23:19:35', '2026-07-06 23:19:35'),
(11, 11, 11, '2026-04-21', NULL, 1, '2026-07-06 23:19:48', '2026-07-06 23:19:48'),
(12, 12, 12, '2026-07-07', NULL, 1, '2026-07-06 23:19:57', '2026-07-06 23:19:57'),
(13, 13, 13, '2026-07-04', NULL, 1, '2026-07-06 23:20:08', '2026-07-06 23:20:08'),
(14, 14, 14, '2026-05-28', NULL, 1, '2026-07-06 23:20:17', '2026-07-06 23:20:17'),
(15, 15, 15, '2026-06-18', NULL, 1, '2026-07-06 23:20:26', '2026-07-06 23:20:26');

-- --------------------------------------------------------

--
-- Table structure for table `sessions`
--

CREATE TABLE `sessions` (
  `id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `user_id` bigint UNSIGNED DEFAULT NULL,
  `ip_address` varchar(45) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `user_agent` text COLLATE utf8mb4_unicode_ci,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `last_activity` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` bigint UNSIGNED NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `password` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `remember_token` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `email_verified_at`, `password`, `remember_token`, `created_at`, `updated_at`) VALUES
(1, 'Test User', 'test@example.com', '2026-07-06 23:01:50', '$2y$12$XMranuNgcXiADet.Q/5Y1OR0vx2IbH/Z5LrXmRonn16gqOQrHBCAO', 'F2KiH0zCcj', '2026-07-06 23:01:51', '2026-07-06 23:01:51'),
(3, 'Admin RT', 'admin@gmail.com', NULL, '$2y$12$SykKE6QXRTZZpSZ55CQFHOnS5nyzap.S2oeTHPo7L.WwRa9ih6ONe', NULL, '2026-07-07 08:02:00', '2026-07-07 08:02:00');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `cache`
--
ALTER TABLE `cache`
  ADD PRIMARY KEY (`key`),
  ADD KEY `cache_expiration_index` (`expiration`);

--
-- Indexes for table `cache_locks`
--
ALTER TABLE `cache_locks`
  ADD PRIMARY KEY (`key`),
  ADD KEY `cache_locks_expiration_index` (`expiration`);

--
-- Indexes for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`),
  ADD KEY `failed_jobs_connection_queue_failed_at_index` (`connection`,`queue`,`failed_at`);

--
-- Indexes for table `jobs`
--
ALTER TABLE `jobs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `jobs_queue_index` (`queue`);

--
-- Indexes for table `job_batches`
--
ALTER TABLE `job_batches`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `kategori_pengeluarans`
--
ALTER TABLE `kategori_pengeluarans`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `migrations`
--
ALTER TABLE `migrations`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `password_reset_tokens`
--
ALTER TABLE `password_reset_tokens`
  ADD PRIMARY KEY (`email`);

--
-- Indexes for table `pembayarans`
--
ALTER TABLE `pembayarans`
  ADD PRIMARY KEY (`id`),
  ADD KEY `pembayarans_rumah_id_foreign` (`rumah_id`),
  ADD KEY `pembayarans_penghuni_id_foreign` (`penghuni_id`);

--
-- Indexes for table `pengeluarans`
--
ALTER TABLE `pengeluarans`
  ADD PRIMARY KEY (`id`),
  ADD KEY `pengeluarans_kategori_pengeluaran_id_foreign` (`kategori_pengeluaran_id`);

--
-- Indexes for table `penghunis`
--
ALTER TABLE `penghunis`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `personal_access_tokens_token_unique` (`token`),
  ADD KEY `personal_access_tokens_tokenable_type_tokenable_id_index` (`tokenable_type`,`tokenable_id`),
  ADD KEY `personal_access_tokens_expires_at_index` (`expires_at`);

--
-- Indexes for table `rumahs`
--
ALTER TABLE `rumahs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `rumahs_nomor_rumah_unique` (`nomor_rumah`);

--
-- Indexes for table `rumah_penghunis`
--
ALTER TABLE `rumah_penghunis`
  ADD PRIMARY KEY (`id`),
  ADD KEY `rumah_penghunis_rumah_id_foreign` (`rumah_id`),
  ADD KEY `rumah_penghunis_penghuni_id_foreign` (`penghuni_id`);

--
-- Indexes for table `sessions`
--
ALTER TABLE `sessions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `sessions_user_id_index` (`user_id`),
  ADD KEY `sessions_last_activity_index` (`last_activity`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_email_unique` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `jobs`
--
ALTER TABLE `jobs`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `kategori_pengeluarans`
--
ALTER TABLE `kategori_pengeluarans`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT for table `pembayarans`
--
ALTER TABLE `pembayarans`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT for table `pengeluarans`
--
ALTER TABLE `pengeluarans`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `penghunis`
--
ALTER TABLE `penghunis`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT for table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `rumahs`
--
ALTER TABLE `rumahs`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- AUTO_INCREMENT for table `rumah_penghunis`
--
ALTER TABLE `rumah_penghunis`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `pembayarans`
--
ALTER TABLE `pembayarans`
  ADD CONSTRAINT `pembayarans_penghuni_id_foreign` FOREIGN KEY (`penghuni_id`) REFERENCES `penghunis` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `pembayarans_rumah_id_foreign` FOREIGN KEY (`rumah_id`) REFERENCES `rumahs` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `pengeluarans`
--
ALTER TABLE `pengeluarans`
  ADD CONSTRAINT `pengeluarans_kategori_pengeluaran_id_foreign` FOREIGN KEY (`kategori_pengeluaran_id`) REFERENCES `kategori_pengeluarans` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `rumah_penghunis`
--
ALTER TABLE `rumah_penghunis`
  ADD CONSTRAINT `rumah_penghunis_penghuni_id_foreign` FOREIGN KEY (`penghuni_id`) REFERENCES `penghunis` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `rumah_penghunis_rumah_id_foreign` FOREIGN KEY (`rumah_id`) REFERENCES `rumahs` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
