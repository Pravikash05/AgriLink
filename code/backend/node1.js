const express = require('express');
const mysql = require('mysql');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Pravikash@123",
  database: "alert"
});

db.connect(err => {
  if (err) throw err;
  console.log("MySQL Connected to alert DB");
});

// GET latest alert
app.get("/api/alert", (req, res) => {
  const q = "SELECT message FROM alerts ORDER BY id DESC LIMIT 1";
  db.query(q, (err, result) => {
    if (err) return res.status(500).json({ error: err });

    if (result.length === 0) {
      return res.json({ message: "No alerts available" });
    }

    res.json({ message: result[0].message });
  });
});

// POST new alert
app.post("/api/alert", (req, res) => {
  const { message } = req.body;

  const q = "INSERT INTO alerts (message) VALUES (?)";
  db.query(q, [message], (err) => {
    if (err) return res.status(500).json({ error: err });

    res.json({ success: true });
  });
});

app.listen(5000, () => console.log("Server running on port 5000"));
