# FlipPlay

FlipPlay adalah aplikasi katalog konten (film, serial, musik, podcast, dan game). Pengunjung dapat melihat semua konten, sedangkan creator dapat menambah, mengubah, dan menghapus kontennya sendiri melalui Creator Studio.

## Teknologi

- Backend: Laravel 12, MySQL, JWT (`php-open-source-saver/jwt-auth`)
- Frontend: HTML, CSS, dan JavaScript murni
- Pengujian API: Postman

## Kebutuhan

- PHP 8.2 atau lebih baru dan Composer
- MySQL atau MariaDB (misalnya dari XAMPP atau Laragon)
- VS Code dengan ekstensi Live Server

## Mengunduh project

```bash
git clone https://github.com/ulfiii316/FLIPPLAY-WEB.git
cd FLIPPLAY-WEB
```

## Menjalankan backend

Buat database kosong bernama `flipplay`, lalu jalankan:

```bash
composer install
cp .env.example .env
```

Sesuaikan `DB_USERNAME` dan `DB_PASSWORD` di `.env`, kemudian:

```bash
php artisan key:generate
php artisan jwt:secret --force
php artisan migrate --seed
php artisan storage:link
php artisan serve
```

API berjalan di `http://127.0.0.1:8000/api`.

## Menjalankan frontend

Buka folder project ini di VS Code, lalu klik **Go Live**. Pengaturan di `.vscode/settings.json` membuat Live Server hanya melayani folder `frontend`. Buka `http://127.0.0.1:5500/index.html`.

Tanpa Live Server, jalankan dari folder project di terminal kedua:

```bash
php -S 127.0.0.1:5500 -t frontend
```

## Akun demo

Password semua akun: `password123`

| Role | Email |
| --- | --- |
| user | `user@flipplay.test` |
| creator | `creator@flipplay.test` |
| creator (kedua) | `creator2@flipplay.test` |

Akun yang dibuat lewat halaman Daftar selalu memiliki role `user`.

## Fitur dan cara penggunaan

| Fitur | Cara penggunaan |
| --- | --- |
| Katalog konten | Buka beranda. Klik gambar cover untuk membalik kartu dan membaca deskripsinya. Tombol "Sebelumnya" dan "Berikutnya" muncul jika konten lebih dari 8 |
| Registrasi | Klik "Daftar", isi nama, email, dan password. Akun baru memiliki role `user` |
| Login dan logout | Klik "Login", masukkan email dan password. Klik "Logout" di navigasi untuk keluar |
| Hak akses berdasarkan role | Menu Creator Studio hanya muncul untuk `creator`. Pengguna lain yang membuka `studio.html` dialihkan ke halaman login |
| Tambah konten | Login sebagai creator, buka Creator Studio, isi form dan pilih gambar cover, lalu klik "Tambah konten" |
| Ubah konten | Di Creator Studio, klik "Ubah" pada konten, ganti isinya, lalu klik "Simpan perubahan". Gambar boleh dikosongkan |
| Hapus konten | Di Creator Studio, klik "Hapus" pada konten, lalu konfirmasi |
| Upload gambar | JPG, PNG, atau WebP maksimal 2 MB. Klik "Buka file gambar" untuk melihat file dari URL API |
| Validasi dan pesan error | Isian yang salah ditandai langsung di bawah field-nya |
| Penanganan sesi | Jika token kedaluwarsa atau tidak valid, pengguna kembali ke halaman login dengan pesan sesi berakhir |

## Konfigurasi

| Yang diatur | Lokasi |
| --- | --- |
| Alamat API untuk frontend | `API_BASE_URL` di `frontend/js/config.js` |
| Alamat frontend yang diizinkan CORS | `FRONTEND_URLS` di `.env` |
| Masa berlaku token (menit) | `JWT_TTL` di `.env` |

Setelah mengubah `.env`, jalankan `php artisan config:clear`, lalu jalankan ulang `php artisan serve`.

## Struktur folder

```text
app/Http/Controllers/     AuthController, ContentController, CreatorContentController
app/Http/Middleware/      EnsureRole (middleware role)
app/Http/Requests/        Aturan dan pesan validasi
app/Http/Resources/       ContentResource (bentuk JSON dan file_url)
app/Policies/             ContentPolicy (hanya pemilik yang boleh mengubah)
config/cors.php           Izin alamat frontend
database/                 Migration, akun demo, dan contoh konten
routes/api.php            Daftar endpoint
frontend/                 Halaman beranda, login, register, Creator Studio
frontend/js/config.js     Base URL dan daftar endpoint
frontend/js/api.js        apiFetch, satu-satunya pemanggil fetch
frontend/js/session.js    Token, role, route guard, logout
frontend/js/ui.js         Navigasi, pesan, loading, error per field
frontend/js/pages/        Logika tiap halaman
postman/                  Postman Collection dan contoh gambar
API.md                    Dokumentasi endpoint
```

## Dokumentasi dan pengujian API

Daftar endpoint ada di [API.md](API.md). Untuk menguji, import `postman/FlipPlay.postman_collection.json` ke Postman, lalu jalankan foldernya berurutan. Token tersimpan otomatis setelah request login. Pada request "Tambah konten", pilih ulang file untuk field `file_path`, misalnya `postman/contoh-cover.png`.

## Masalah umum

| Gejala | Penyelesaian |
| --- | --- |
| "Tidak bisa terhubung ke server" | Pastikan `php artisan serve` berjalan dan alamat frontend ada di `FRONTEND_URLS` |
| Gambar tidak muncul | Jalankan `php artisan storage:link` |
| Error 500 saat login | Jalankan `php artisan jwt:secret --force`, lalu jalankan ulang server |
| `composer install` meminta `ext-sodium` | Aktifkan `extension=sodium` di `php.ini`, lalu ulangi |
