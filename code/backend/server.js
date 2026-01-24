const express = require('express');
const mysql = require('mysql');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// MySQL Connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Pravikash@123",
    database: "agrilink"
});

db.connect(err => {
    if (err) throw err;
    console.log("MySQL Connected!");
});

// ================= BASE REPORT =================
app.get("/stats", (req, res) => {
    const q1 = `SELECT district, COUNT(*) AS total_farmers FROM farmers GROUP BY district`;
    const q2 = `SELECT district, AVG(profit_3years) AS avg_profit FROM farmers GROUP BY district`;
    const q3 = `SELECT crop_variety, COUNT(*) AS count FROM farmers GROUP BY crop_variety`;

    let data = {};

    db.query(q1, (err, r1) => {
        if (err) return res.status(500).json(err);
        data.farmersByDistrict = r1;

        db.query(q2, (err, r2) => {
            if (err) return res.status(500).json(err);
            data.avgProfitByDistrict = r2;

            db.query(q3, (err, r3) => {
                if (err) return res.status(500).json(err);
                data.cropCount = r3;

                res.json(data);
            });
        });
    });
});

// ================= ADVANCED REPORT =================
app.get("/report", (req, res) => {
    const q1 = `SELECT district, AVG(profit_3years) AS avg_profit 
                FROM farmers GROUP BY district 
                ORDER BY avg_profit DESC LIMIT 5`;

    const q2 = `SELECT crop_variety, AVG(profit_3years) AS avg_profit 
                FROM farmers GROUP BY crop_variety 
                ORDER BY avg_profit DESC LIMIT 5`;

    const q3 = `SELECT district, SUM(land_area) AS total_land 
                FROM farmers GROUP BY district`;

    let data = {};

    db.query(q1, (err, r1) => {
        if (err) return res.status(500).json(err);
        data.topProfitDistricts = r1;

        db.query(q2, (err, r2) => {
            if (err) return res.status(500).json(err);
            data.topCrops = r2;

            db.query(q3, (err, r3) => {
                if (err) return res.status(500).json(err);
                data.landArea = r3;

                res.json(data);
            });
        });
    });
});

// Start Server
app.listen(5000, () => {
    console.log("Backend running on http://localhost:5000");
});
