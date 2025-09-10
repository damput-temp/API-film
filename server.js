const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3200;

// === MIDDLEWARE ===
app.use(cors());

// === ROUTES ===
app.get('/', (req, res) => {
    res.json({
        ok: true,
        service: 'film-api',
        time: new Date().toISOString()
    });
});

// Middleware fallback untuk menangani rute 404 Not Found
app.use((req, res) => {
    res.status(404).json({ error: 'Rute tidak ditemukan' });
});

// Start server
app.listen(PORT, () => {
    console.log('Server aktif di http://localhost:${PORT}');
});