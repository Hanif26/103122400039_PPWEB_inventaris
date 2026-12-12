# Dokumentasi Praktikum Week 11
## Aplikasi Inventaris React, NestJS, Prisma, dan PostgreSQL

### 1. Deskripsi Praktikum

Praktikum Week 11 membahas pengembangan aplikasi Inventaris yang mengintegrasikan frontend dan backend menggunakan teknologi React, NestJS, Prisma ORM, dan PostgreSQL.

Aplikasi ini dibuat untuk mengelola data kategori dan produk. Pengguna dapat menambahkan, melihat, mencari, mengubah, serta menghapus produk melalui antarmuka aplikasi.

Selain itu, aplikasi dilengkapi dengan fitur pencarian produk, filter kategori, dan filter stok menipis.

### 2. Teknologi yang Digunakan

| Teknologi | Kegunaan |
|---|---|
| React | Membangun antarmuka frontend |
| Vite | Menjalankan development server frontend |
| NestJS | Membangun backend dan REST API |
| Prisma ORM | Menghubungkan backend dengan database |
| PostgreSQL | Menyimpan data aplikasi |
| REST Client | Menguji endpoint API |
| pgAdmin 4 | Mengelola database PostgreSQL |

### 3. Struktur Project

```text
inventaris-web/
├── inventaris-be/
│   ├── src/
│   ├── prisma/
│   ├── test.http
│   ├── .env
│   └── package.json
│
└── inventaris-fe/
    ├── src/
    ├── public/
    └── package.json
```

### 4. Konfigurasi dan Persiapan

Tahapan persiapan yang telah dilakukan:

1. Menginstal Node.js dan npm.
2. Menginstal PostgreSQL melalui Homebrew.
3. Menginstal pgAdmin 4.
4. Membuat database `inventaris`.
5. Mengekstrak project praktikum.
6. Membuka folder project menggunakan Visual Studio Code.
7. Menginstal seluruh dependencies backend dan frontend.
8. Mengatur koneksi database melalui file `.env`.
9. Menjalankan migrasi Prisma menggunakan perintah:

```bash
npx prisma migrate dev
```

Migrasi berhasil dijalankan dan struktur database berhasil disinkronkan.

### 5. Menjalankan Aplikasi

#### 5.1 Menjalankan Backend

Backend dijalankan melalui terminal pada folder `inventaris-be` menggunakan perintah:

```bash
npm run start:dev
```

Backend berhasil berjalan pada alamat:

```text
http://localhost:3001
```

Endpoint yang tersedia meliputi:

- `GET /categories`
- `GET /categories/:id`
- `POST /categories`
- `PATCH /categories/:id`
- `DELETE /categories/:id`
- `GET /products`
- `GET /products/:id`
- `POST /products`
- `PATCH /products/:id`
- `DELETE /products/:id`

#### 5.2 Menjalankan Frontend

Frontend dijalankan melalui terminal baru pada folder `inventaris-fe` menggunakan perintah:

```bash
npm run dev
```

Frontend berhasil berjalan pada alamat:

```text
http://localhost:5174
```
### 5.3 Tampilan Awal Aplikasi

Berikut merupakan tampilan awal aplikasi Inventaris
setelah frontend berhasil dijalankan.

![Tampilan Awal](screenshots/01-tampilan-awal.png)

### 6. Pengujian REST API

Pengujian backend dilakukan menggunakan REST Client melalui file `test.http`.

Pengujian mencakup:

1. Mengambil seluruh data kategori.
2. Menambahkan kategori baru.
3. Menambahkan produk.
4. Mengambil seluruh data produk.
5. Mengambil produk dengan kondisi stok menipis.
6. Mencari produk berdasarkan nama.
7. Memperbarui stok produk.
8. Menghapus produk.
9. Menguji validasi stok negatif.
10. Menguji penolakan field yang tidak dikenal.
11. Menguji relasi kategori yang tidak valid.
12. Menguji penghapusan kategori yang masih memiliki produk.

Hasil pengujian menunjukkan bahwa endpoint dapat dijalankan dan skenario validasi yang diuji dapat dilakukan tanpa kendala teknis.

### 7. Pengujian Fitur Frontend

Setelah backend berhasil dijalankan, dilakukan pengujian terhadap fitur-fitur yang tersedia pada halaman aplikasi Inventaris.

#### 7.1 Menampilkan Kategori

Aplikasi berhasil mengambil dan menampilkan data kategori dari database PostgreSQL melalui backend.

Kategori yang ditampilkan antara lain:

- Makanan
- Makanan Ringan 2026

#### 7.2 Menambahkan Produk

Pengujian dilakukan dengan menambahkan produk melalui
formulir pada halaman Inventaris.

![Form Tambah Produk](screenshots/03-form-tambah-produk.png)

Setelah data dimasukkan dan disimpan, produk berhasil
ditampilkan pada daftar produk.

![Produk Berhasil Ditambahkan](screenshots/04-produk-berhasil-ditambahkan.png)

#### 7.3 Pencarian Produk

Fitur pencarian diuji dengan memasukkan nama produk pada kolom pencarian.

Hasil pengujian:
- Pencarian menggunakan kata kunci `Nasi` berhasil menampilkan produk Nasi Cumi.
- Pencarian menggunakan kata kunci `Teh` tidak menampilkan produk karena tidak ditemukan data yang sesuai.

#### 7.4 Filter Kategori

Pengujian dilakukan dengan memilih kategori Makanan pada dropdown filter.

Hasilnya, aplikasi berhasil menampilkan produk yang termasuk dalam kategori tersebut.

#### 7.5 Filter Stok Menipis

Pengujian pertama dilakukan menggunakan produk dengan stok 20 dan batas minimum 5.

Ketika filter stok menipis diaktifkan, produk tidak ditampilkan karena jumlah stok masih berada di atas batas minimum.

Selanjutnya, stok produk diubah menjadi 3 dengan batas minimum tetap 5. Setelah filter diaktifkan kembali, produk berhasil ditampilkan sebagai produk dengan stok menipis.

#### 7.6 Mengubah Data Produk

Pengujian dilakukan dengan mengubah jumlah stok Nasi Cumi dari 20 menjadi 3.

Setelah perubahan disimpan, data berhasil diperbarui dan ditampilkan pada halaman aplikasi.

#### 7.7 Menghapus Produk

Pengujian terakhir dilakukan dengan menghapus produk Nasi Cumi melalui tombol Hapus.

Setelah proses penghapusan dilakukan, produk berhasil dihilangkan dari daftar produk.

### 8. Hasil Pengujian

| No. | Fitur yang Diuji | Hasil |
|---|---|---|
| 1 | Menampilkan kategori | Berhasil |
| 2 | Menampilkan produk | Berhasil |
| 3 | Menambahkan produk | Berhasil |
| 4 | Pencarian produk | Berhasil |
| 5 | Filter kategori | Berhasil |
| 6 | Filter stok menipis | Berhasil |
| 7 | Mengubah data produk | Berhasil |
| 8 | Menghapus produk | Berhasil |

### 9. Kendala dan Penyelesaian

#### 9.1 Koneksi CORS

Pada saat pertama kali frontend dijalankan, muncul kendala CORS karena alamat origin frontend belum sesuai dengan konfigurasi yang diizinkan oleh backend.

Penyelesaian dilakukan dengan menyesuaikan konfigurasi CORS pada file `main.ts` agar backend mengizinkan origin frontend yang digunakan, yaitu `http://localhost:5174`.

Setelah konfigurasi diperbaiki, frontend berhasil mengambil data dari backend.

#### 9.2 Relasi Kategori Produk

Pada saat pengujian penambahan produk melalui REST Client, sempat terjadi kesalahan karena ID kategori yang digunakan tidak sesuai dengan data kategori yang tersedia.

Penyelesaian dilakukan dengan menggunakan ID kategori yang valid dari hasil GET `/categories`. Setelah itu, proses penambahan produk berhasil dilakukan.

### 10. Kesimpulan

Berdasarkan seluruh tahapan praktikum Week 11, aplikasi Inventaris berhasil dijalankan dengan mengintegrasikan frontend React, backend NestJS, Prisma ORM, dan database PostgreSQL.

Pengujian menunjukkan bahwa aplikasi dapat mengambil dan mengelola data kategori maupun produk melalui REST API. Fitur utama seperti menambahkan produk, menampilkan data, pencarian, filter kategori, filter stok menipis, mengubah data, dan menghapus produk juga berhasil dijalankan melalui antarmuka frontend.

Melalui praktikum ini, diperoleh pemahaman mengenai proses integrasi antara frontend dan backend, pengelolaan database menggunakan Prisma ORM, penerapan REST API, serta pengujian fungsional aplikasi.

Secara keseluruhan, aplikasi Inventaris telah berhasil dijalankan dan fitur-fitur utama yang diuji dapat berfungsi sesuai dengan tujuan praktikum.