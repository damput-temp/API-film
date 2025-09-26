require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('./database.js');

const app = express();
const PORT = process.env.PORT || 3200;

app.use(cors());
app.use(express.json());

// Endpoint DIRECTORS CRUD
// Get all directors
app.get('/directors', (req, res) => {
  const sql = "SELECT * FROM directors ORDER BY name ASC";
  db.all(sql, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

// Get director by ID
app.get('/directors/:id', (req, res) => {
  const sql = "SELECT * FROM directors WHERE id = ?";
  db.get(sql, [req.params.id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!row) {
      return res.status(404).json({ error: 'Sutradara tidak ditemukan' });
    }
    res.json(row);
  });
});

// Add new director
app.post('/directors', (req, res) => {
  const { name } = req.body;
  if (!name) {
    return res.status(400).json({ error: 'name wajib diisi' });
  }
  const sql = "INSERT INTO directors (name) VALUES (?)";
  db.run(sql, [name], function (err) {
    if (err) {
      if (err.message.includes('UNIQUE')) {
        return res.status(409).json({ error: 'Nama sutradara sudah ada' });
      }
      return res.status(500).json({ error: err.message });
    }
    res.status(201).json({ id: this.lastID, name });
  });
});

// Update director
app.put('/directors/:id', (req, res) => {
  const { name } = req.body;
  if (!name) {
    return res.status(400).json({ error: 'name wajib diisi' });
  }
  const sql = "UPDATE directors SET name = ? WHERE id = ?";
  db.run(sql, [name, req.params.id], function (err) {
    if (err) {
      if (err.message.includes('UNIQUE')) {
        return res.status(409).json({ error: 'Nama sutradara sudah ada' });
      }
      return res.status(500).json({ error: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Sutradara tidak ditemukan' });
    }
    res.json({ id: Number(req.params.id), name });
  });
});

// Delete director
app.delete('/directors/:id', (req, res) => {
  const sql = "DELETE FROM directors WHERE id = ?";
  db.run(sql, [req.params.id], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Sutradara tidak ditemukan' });
    }
    res.status(204).send();
  });
});

// Status endpoint
app.get('/status', (req, res) => {
  res.json({ ok: true, service: 'film-api' });
});

// Get all movies
app.get('/movies', (req, res) => {
  const sql = "SELECT * FROM movies ORDER BY title ASC";
  db.all(sql, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

// Get movie by ID
app.get('/movies/:id', (req, res) => {
  const sql = "SELECT * FROM movies WHERE id = ?";
  db.get(sql, [req.params.id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!row) {
      return res.status(404).json({ error: 'Film tidak ditemukan' });
    }
    res.json(row);
  });
});

// Add new movie
app.post('/movies', (req, res) => {
  const { title, director, year } = req.body;

  if (!title || !director || !year) {
    return res.status(400).json({ error: 'title, director, year wajib diisi' });
  }

  const sql = "INSERT INTO movies (title, director, year) VALUES (?,?,?)";
  db.run(sql, [title, director, year], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.status(201).json({
      id: this.lastID,
      title,
      director,
      year,
    });
  });
});

// Update movie
app.put('/movies/:id', (req, res) => {
  const { title, director, year } = req.body;
  const sql = "UPDATE movies SET title = ?, director = ?, year = ? WHERE id = ?";

  db.run(sql, [title, director, year, req.params.id], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Film tidak ditemukan' });
    }
    res.json({
      id: Number(req.params.id),
      title,
      director,
      year,
    });
  });
});

// Delete movie
app.delete('/movies/:id', (req, res) => {
  const sql = "DELETE FROM movies WHERE id = ?";
  db.run(sql, [req.params.id], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Film tidak ditemukan' });
    }
    res.status(204).send();
  });
});

// Catch-all route (404)
app.use((req, res) => {
  res.status(404).json({ error: 'Rute tidak ditemukan' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server aktif di http://localhost:${PORT}`);
});
