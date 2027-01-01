# BusGo Pariwisata — Website Penyewaan Bus Pariwisata

Proyek ini memenuhi seluruh ketentuan teknis:
- **Stack:** HTML, Tailwind CSS (CDN), Vanilla JavaScript, dan Node.js Express
- **Minimal 3 Halaman Web:**
  1. `index.html` — Beranda & Katalog Armada + Kalkulator Estimasi & Form Booking
  2. `login.html` — Halaman Login & Autentikasi
  3. `riwayat.html` — Riwayat Booking Aktif & Sampah (Soft Delete / Restore)
- **Login & Logout** dengan token sesi berbasis HMAC
- **Validasi sisi client & sisi server** sebelum data disimpan
- **CRUD lengkap** (Create booking, Read armada & booking, Update booking, Soft Delete & Restore)
- **HTTP Method sesuai standar REST:** `GET`, `POST`, `PUT`, `PATCH`, `DELETE`
- **External API publik:** Mengambil kutipan perjalanan harian dari DummyJSON Quotes API
- **Pemisahan logika bisnis & tampilan:** Backend (`src/controllers`, `src/routes`, `src/middleware`) & Frontend (`public/js/api.js`)
- **Keamanan:** Kredensial & konfigurasi di `.env` (template di `.env.example`) dan dilengkapi `.gitignore`

## Cara Menjalankan Lokal
```bash
npm install
cp .env.example .env
npm start
```
Buka browser ke `http://localhost:3000`.

## Akun Demo Login
- **Username:** `admin` | **Password:** `admin123`
- **Username:** `syafiq` | **Password:** `syafiq123`


