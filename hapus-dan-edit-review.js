const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3200;

// === MIDDLEWARE ===
app.use(cors());
app.use(express.json());

let idSequence = 2;
let reviews = [
    {
        id: 1,
        film_id: "2baf70d1-42bb-4437-b551-e5fed5a87abe", // Spirited Away
        user: "Andi",
        rating: 5,
        comment: "Film animasi terbaik sepanjang masa."
    }
];

// === ROUTES ===
app.get('/', (req, res) => {
    res.json({
        ok: true,
        service: 'film-api',
        time: new Date().toISOString()
    });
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

// Middleware fallback untuk menangani rute 404 Not Found
app.use((req, res) => {
    res.status(404).json({ error: 'Rute tidak ditemukan' });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server aktif di http://localhost:${PORT}`);
});