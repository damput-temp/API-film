// server.js

// Import modul yang dibutuhkan
const express = require('express');
const cors = require('cors');

const app = express();
const port = 3300; // Port yang akan digunakan

app.use(cors());
app.use(express.json());

let idSequence = 1;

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

let films = [];

async function fetchAPI() {
  try {
    const response = await fetch("https://ghibliapi.dev/films");
    const dataFilms = await response.json();

    const pushDataFilms = dataFilms.map(film => {
      return {
        film_id: film.id,
        title: film.title,
        original_title: film.original_title,
        original_title_romanised: film.original_title_romanised,
        image: film.image,
        description: film.description,
        director: film.director,
        producer: film.producer,
        release_date: film.release_date,
        running_time: film.running_time,
        rt_score: film.rt_score,
        reviews: []
      };
    });

    films.push(...pushDataFilms);
    console.log("berhasil memasukkan data film!");
  } catch (error) {

  }
}

fetchAPI();

// --- Endpoint lainnya akan ditambahkan di sini ---
// Contoh: Endpoint status
app.get('/status', (req, res) => {
  res.json({ status: 'Server berjalan dengan baik!', data_film: films });
});

// Contoh: Endpoint untuk mendapatkan semua ulasan
app.get('/reviews', (req, res) => {
  let allReviews = films.flatMap(film => film.reviews)
  res.json(allReviews);
});

// Contoh: Endpoint untuk mendapatkan ulasan berdasarkan film_id
app.get('/reviews/:film_id', (req, res) => {
  const film_id = req.params.film_id;
  const filmReviews = films.find(film => film.film_id === film_id);
  res.json(filmReviews.reviews);
});

// POST tambah review baru
app.post("/reviews", (req, res) => {
  const { film_id, user, rating, comment } = req.body || {};
  if (!film_id || !user || !rating || !comment) {
    return res.status(400).json({ message: "Semua field harus diisi." });
  }

  const findFilm = films.find(f => f.film_id == film_id);

  const newReview = {
    comment_id: idSequence++,
    film_id: film_id,
    user: user,
    rating: rating,
    comment: comment
  };

  findFilm.reviews.push(newReview);
  res.status(201).json({
    newReview: newReview,
    dataFilm: findFilm
  });
});

app.put('/reviews/:id', (req, res) => {
  const { film_id, rating, comment } = req.body || {};
  if (!film_id || !rating || !comment) {
    return res.status(404).json({
      message_error: "data yang dikirim belum lengkap!"
    });
  }

  const comment_id = Number(req.params.id);
  if (!film_id || !comment_id) {
    return res.status(404).json({
      message_error: "data tidak ditemukan!"
    });
  }
  // mencari data film yang review-nya mau di update
  const findFilm = films.find(f => f.film_id === film_id);
  if (!findFilm) {
    return res.status(404).json({
      message_error: "data film tidak ditemukan!"
    });
  }

  // mencari lokasi data review yang mau di update
  const findIndexReview = findFilm.reviews.findIndex(r => r.comment_id == comment_id);

  if (findIndexReview === -1) {
    return res.status(404).json({
      message_error: "data review tidak ditemukan!"
    });
  }

  const updateReview = {
    comment_id: comment_id,
    film_id: film_id,
    user: findFilm.reviews[findIndexReview].user,
    rating: rating,
    comment: comment
  };

  findFilm.reviews[findIndexReview] = updateReview;

  return res.status(200).json({
    message_success: "review telah di update!",
    data_update: updateReview,
    isi_setelah_update: findFilm.reviews
  });
});

app.delete("/reviews/:id", (req, res) => {
  const { film_id } = req.body || {};
  if (!film_id) {
    return res.status(404).json({
      message_error: "data yang dikirim belum lengkap!"
    });
  } 
  
  const comment_id = Number(req.params.id);
  if (!comment_id) {
    return res.status(404).json({
      message_error: "data tidak ditemukan!"
    });
  }

  // mencari data film yang review-nya mau di update
  const findFilm = films.find(f => f.film_id === film_id);
  if (!findFilm) {
    return res.status(404).json({
      message_error: "data film tidak ditemukan!"
    });
  }

  // mencari lokasi data review yang mau di update
  const findIndexReview = findFilm.reviews.findIndex(r => r.comment_id == comment_id);

  if (findIndexReview === -1) {
    return res.status(404).json({
      message_error: "data review tidak ditemukan!"
    });
  }

  findFilm.reviews.splice(findIndexReview, 1);
  res.status(200).json({
    message_success: "data berhasil di hapus!",
    isi_setelah_hapus: findFilm
  });

});

// Mulai server
app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});