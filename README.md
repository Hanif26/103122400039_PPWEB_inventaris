# Aplikasi Inventaris

Aplikasi inventaris berbasis web untuk mengelola data produk dan kategori. Proyek ini dikembangkan sebagai bagian dari Praktikum Pemrograman Web.

## Teknologi

- Frontend: React, TypeScript, Vite
- Backend: NestJS, Prisma ORM
- Database: PostgreSQL (Neon)
- Pengujian: Vitest
- Deployment: Vercel

## Demo Aplikasi

| Komponen | Alamat |
|---|---|
| Frontend | https://inventaris-frontend-bice.vercel.app/ |
| Backend | https://inventaris-backend.vercel.app/ |

## Struktur Proyek

- `inventaris-fe/` — aplikasi frontend.
- `inventaris-be/` — REST API backend.
- `screenshots/` — dokumentasi tangkapan layar.
- `PANDUAN-INSTALASI.md` — panduan instalasi.

## Deployment

### Database
Database menggunakan PostgreSQL dari Neon. Koneksi database dikonfigurasi melalui environment variable `DATABASE_URL` pada Vercel.

### Backend
- Platform: Vercel
- Root Directory: `inventaris-be`
- Environment Variable: `DATABASE_URL`
- URL: https://inventaris-backend.vercel.app/

### Frontend
- Platform: Vercel
- Root Directory: `inventaris-fe`
- Build Command: `npm run build`
- Output Directory: `dist`
- URL: https://inventaris-frontend-bice.vercel.app/

Frontend telah dikonfigurasi agar terhubung dengan backend yang sudah dideploy.

## Menjalankan Secara Lokal

### Backend

Masuk ke direktori backend:

    cd inventaris-be
    npm install

Atur `DATABASE_URL` pada file `.env`, kemudian jalankan:

    npx prisma generate
    npx prisma migrate deploy
    npm run start:dev

Backend berjalan pada `http://localhost:3001`.

### Frontend

Buka terminal baru:

    cd inventaris-fe
    npm install
    npm run dev

Frontend berjalan pada `http://localhost:5173`.

## Pengujian Backend

Jalankan perintah berikut dari direktori `inventaris-be`:

    npm test
    npm run test:e2e
    npm run test:cov
    npm run build
