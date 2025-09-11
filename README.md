# Proyek API Ulasan Film - Kelompok 1
## Anggota Kelompok
- MUHAMAD ABDUL GHOFUR (362458302016)
- M. HILMI ZAMZAMI ( 362458302071 )
- MUHAMMAD AINUL HUDA ( 362458302075 )
- DANIL AMRULLOH (362458302131)
## Deskripsi Proyek
API ini adalah layanan internal untuk mengelola ulasan film
dari Studio Ghibli,
dengan data film yang direferensikan dari Ghibli API publik.
## Cara Menjalankan Proyek
1. Clone repository ini: 'git clone https://github.com/hilmi-zam/api-ulasan-film-kelompok-1.git'
2. Masuk ke direktori: 'cd api-ulasan-film-kelompok-1'
3. Install dependensi: 'npm install'
4. Jalankan server: 'node server.js'
Server akan berjalan di 'http://localhost:3300'.
## Daftar Endpoint
- 'GET /status': Cek status API dan berisi data film yang diambil dari Ghibli API publik.
- 'GET /reviews': Mengambil semua ulasan dari semua film.
- 'GET /reviews/:film_id': Mengambil ulasan spesifik dari film tertentu.
- 'POST /reviews': Membuat ulasan baru.
- 'PUT /reviews/:id': Memperbarui ulasan.
- 'DELETE /reviews/:id': Menghapus ulasan.
## Laporan Riset
[Laporan_Riset.pdf](https://github.com/user-attachments/files/22286131/Laporan_Riset.pdf)
## Koleksi Pengujian
[Koleksi_Pengujian.json](https://github.com/user-attachments/files/22286250/Koleksi_Pengujian.json)
