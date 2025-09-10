// server.js
const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

let idSequence = 2;

// Basis data sementara untuk ulasan
let reviews = [
  {
    id: 1,
    filmid: "2baf70d1-42bb-4437-b551-e5fed5a87abe", // Spirited Away
    user: "Andi",
    rating: 5,
    comment: "Film animasi terbaik sepanjang masa!"
  }
];

// GET semua review
app.get("/reviews", (req, res) => {
  res.json(reviews);
});

// POST tambah review baru
app.post("/reviews", (req, res) => {
  const { filmid, user, rating, comment } = req.body;

  if (!filmid || !user || !rating || !comment) {
    return res.status(400).json({ message: "Semua field harus diisi." });
  }

  const newReview = {
    id: idSequence++,
    filmid,
    user,
    rating,
    comment
  };

  reviews.push(newReview);
  res.status(201).json(newReview);
});

// Server jalan di port 3000
const PORT = 3300;
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
