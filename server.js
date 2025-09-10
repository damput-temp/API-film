// server.js

// Import modul yang dibutuhkan
const express = require('express');
const axios = require('axios'); // Untuk melakukan HTTP request ke API eksternal

const app = express();
const port = 3300; // Port yang akan digunakan

let idSequence = 2;

// Basis data sementara untuk ulasan
let reviews = [
  {
    id: 1,
    film_id: "2baf70d1-42bb-4437-b551-e5fed5a87abe", // Spirited Away
    user: "Andi",
    rating: 5,
    comment: "Film animasi terbaik sepanjang masa!"
  }
];

// Endpoint untuk mendapatkan daftar semua film
// app.get('/films', async (req, res) => {
//   try {
//     // URL Studio Ghibli API untuk mendapatkan daftar film
//     const ghibliApiUrl = 'https://ghibliapi.com/films';

//     // Lakukan GET request ke Studio Ghibli API
//     const response = await axios.get(ghibliApiUrl);
//     const films = response.data;

//     // Kirimkan daftar film sebagai respons
//     res.json(films);
//   } catch (error) {
//     console.error('Error fetching films from Ghibli API:', error.message);
//     // Kirimkan pesan error jika terjadi masalah
//     res.status(500).json({ message: 'Gagal mengambil data film dari Studio Ghibli API.' });
//   }
// });

// --- Endpoint lainnya akan ditambahkan di sini ---
// Contoh: Endpoint status
app.get('/status', (req, res) => {
  res.json({ status: 'Server berjalan dengan baik!' });
});

// Contoh: Endpoint untuk mendapatkan semua ulasan
app.get('/reviews', (req, res) => {
  res.json(reviews);
});

// Contoh: Endpoint untuk mendapatkan ulasan berdasarkan film_id
app.get('/reviews/:film_id', (req, res) => {
  const film_id = req.params.film_id;
  const filmReviews = reviews.filter(review => review.film_id === film_id);
  res.json(filmReviews);
});

// POST tambah review baru
app.post("/reviews", (req, res) => {
  const { film_id, user, rating, comment } = req.body;

  if (!film_id || !user || !rating || !comment) {
    return res.status(400).json({ message: "Semua field harus diisi." });
  }

  const newReview = {
    id: idSequence++,
    film_id,
    user,
    rating,
    comment
  };

  reviews.push(newReview);
  res.status(201).json(newReview);
});

app.put('/reviews/:id', (req, res) => {
    const { rating, comment } = req.body || {};
    if(!rating || !comment) {
        return res.status(404).json({
            message_error: "data yang dikirim belum lengkap!"
        });
    }

    const idRequest = Number(req.params.id);
    if(!idRequest) {
        return res.status(404).json({
            message_error: "data tidak ditemukan!"
        });
    }
    // mencari data review yang mau di update
    const findReview = reviews.find(r => r.id === idRequest);
    // mencari lokasi data review yang mau di update
    const findIndexReview = reviews.findIndex(r => r.id == idRequest);

    if(findIndexReview === -1 || !findReview) {
        return res.status(404).json({
            message_error: "data review tidak ditemukan!"
        });
    }

    const updateReview = {
        id: findReview.id,
        film_id: findReview.film_id,
        user: findReview.user,
        rating: rating,
        comment: comment
    };

    reviews[findIndexReview] = updateReview;

    return res.status(200).json({
        message_success: "review telah di update!",
        data_update: updateReview,
        isi_setelah_update: reviews
    });
});

app.delete("/reviews/:id", (req, res) => {
    const idRequest = Number(req.params.id);
    const findIndexReview = reviews.findIndex(r => r.id == idRequest); 
    if(findIndexReview == -1) {
        return res.status(404).json({
            message_error: "data tidak ditemukan!"
        });
    }

    reviews.splice(findIndexReview, 1);
    res.status(204).json({
        message_success: "data berhasil di hapus!",
        isi_setelah_hapus: reviews
    });

});

// Mulai server
app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});