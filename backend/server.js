const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const { Pool } = require("pg");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Connect PostgreSQL
const pool = new Pool({
  user: "student",
  host: "192.168.79.19",
  database: "studentdb",
  password: "12345678",
  port: 5432,
});

pool.connect()
  .then((client) => {
    console.log("✅ Kết nối PostgreSQL OK");
    client.release();
  })
  .catch((err) => {
    console.error("❌ LỖI KẾT NỐI POSTGRESQL:", err.message);
  });


// func utils query DB
async function query(sql, params = []) {
  const result = await pool.query(sql, params);
  return result.rows;
}

// get all student
app.get("/api/students", async (req, res) => {
  try {
    const rows = await query(
      "SELECT id, name, age, major FROM students ORDER BY id ASC"
    );
    res.json(rows);
  } catch (err) {
    console.error("Error get students:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// add student
app.post("/api/students", async (req, res) => {
  try {
    const { name, age, major } = req.body;
    const rows = await query(
      "INSERT INTO students (name, age, major) VALUES ($1, $2, $3) RETURNING id, name, age, major",
      [name, age, major]
    );
    res.json(rows[0]);
  } catch (err) {
    console.error("Error create student:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// update student
app.put("/api/students/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { name, age, major } = req.body;
    const rows = await query(
      `UPDATE students
       SET name = $1, age = $2, major = $3, updated_at = NOW()
       WHERE id = $4
       RETURNING id, name, age, major`,
      [name, age, major, id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.json(rows[0]);
  } catch (err) {
    console.error("Error update student:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// delete student
app.delete("/api/students/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await query("DELETE FROM students WHERE id = $1", [id]);
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    console.error("Error delete student:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// start server
const PORT = 4000;
app.listen(PORT, "0.0.0.0", () =>
  console.log(`✅ Backend (PostgreSQL) run in http://localhost:${PORT}`)
);
