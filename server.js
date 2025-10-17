// server.js
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const initDatabase = require('./db');

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

let db;

// Start everything in an async function
(async () => {
  try {
    db = await initDatabase();

    // Only start the server after DB is ready
    const PORT = 3000;
    app.listen(PORT, () => {
      console.log(` Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error(' Failed to start app:', err);
    process.exit(1);
  }
})();

// POST API to add a user
app.post('/api/users', async (req, res) => {
  try {
    if (!db) return res.status(500).json({ message: 'Database not ready' });

    const { name, age, gender } = req.body;
    if (!name || !age || !gender)
      return res.status(400).json({ message: 'All fields are required' });

    await db.query('INSERT INTO users (name, age, gender) VALUES (?, ?, ?)', [
      name,
      age,
      gender,
    ]);

    res.json({ message: ' User added successfully!' });
  } catch (err) {
    console.error('Error inserting user:', err);
    res.status(500).json({ message: 'Database error' });
  }
});

// GET API to fetch all users
app.get('/api/users', async (req, res) => {
  try {
    if (!db) return res.status(500).json({ message: 'Database not ready' });

    const [rows] = await db.query('SELECT * FROM users');
    res.json(rows);
  } catch (err) {
    console.error('Error fetching users:', err);
    res.status(500).json({ message: 'Database error' });
  }
});
