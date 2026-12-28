# Dokumentasi Endpoint API FlipPlay

Base URL lokal: `http://127.0.0.1:8000/api`

Endpoint dengan Auth "Ya" membutuhkan header `Authorization: Bearer <token>`. Kirim juga `Accept: application/json` pada semua request.

| Method | Endpoint | Auth | Role | Deskripsi |
| --- | --- | --- | --- | --- |
| POST | `/auth/register` | Tidak | Semua | Mendaftarkan akun baru, role selalu `user` |
| POST | `/auth/login` | Tidak | Semua | Login, mengembalikan `user` dan `token` JWT |
| GET | `/auth/me` | Ya | user, creator | Profil pengguna yang sedang login |
| POST | `/auth/logout` | Ya | user, creator | Mengakhiri sesi, token masuk blacklist |
| GET | `/contents` | Tidak | Semua | Daftar konten terbaru, 8 per halaman (`?page=2`) |
| GET | `/contents/{id}` | Tidak | Semua | Detail satu konten |
| GET | `/creator/contents` | Ya | creator | Daftar konten milik creator yang login |
| POST | `/creator/contents` | Ya | creator | Menambah konten beserta file cover |
| PATCH | `/creator/contents/{id}` | Ya | creator (pemilik) | Mengubah konten, file cover opsional |
| DELETE | `/creator/contents/{id}` | Ya | creator (pemilik) | Menghapus konten beserta file cover |

## Isi request

**Register** (JSON): `name`, `email`, `password` (minimal 8 karakter), `password_confirmation`

**Login** (JSON): `email`, `password`

**Tambah dan ubah konten** (`multipart/form-data`):

| Field | Aturan |
| --- | --- |
| `title` | Wajib, maksimal 150 karakter |
| `category` | Wajib: `Film`, `Serial`, `Musik`, `Podcast`, atau `Game` |
| `description` | Wajib, 10 sampai 1000 karakter |
| `file_path` | Gambar JPG, PNG, atau WebP, maksimal 2 MB. Wajib saat tambah, opsional saat ubah |

Untuk mengubah konten dengan `multipart/form-data`, kirim sebagai `POST /creator/contents/{id}` dan sertakan field `_method=PATCH`.

## Contoh respons

Login berhasil (200):

```json
{
  "message": "Login berhasil.",
  "user": { "id": 2, "name": "Raka Creator", "email": "creator@flipplay.test", "role": "creator" },
  "token": "eyJ0eXAiOiJKV1QiLCJhbGciOi..."
}
```

Tambah konten berhasil (201):

```json
{
  "data": {
    "id": 9,
    "title": "Lintas Arjuna",
    "category": "Game",
    "description": "Game petualangan mendaki gunung.",
    "file_url": "http://127.0.0.1:8000/storage/covers/namafile.png",
    "creator": "Raka Creator",
    "created_at": "2026-12-28T15:23:14+00:00"
  },
  "message": "Konten berhasil ditambahkan."
}
```

Validasi gagal (422):

```json
{
  "message": "Judul wajib diisi.",
  "errors": { "title": ["Judul wajib diisi."] }
}
```

## Status error

| Status | Arti |
| --- | --- |
| 401 | Belum login, token tidak valid atau kedaluwarsa, atau email/password salah saat login |
| 403 | Sudah login, tetapi role tidak sesuai atau konten milik creator lain |
| 404 | Data tidak ditemukan |
| 413 | Ukuran request melebihi batas server |
| 422 | Validasi gagal, detail per field ada di `errors` |
