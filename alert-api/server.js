const express = require("express");
const cors = require("cors");
const pool = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/alerts", async (req, res) => {
  const result = await pool.query("SELECT * FROM alerts ORDER BY id");
  res.json(result.rows);
});

app.patch("/alerts/:id/reviewed", async (req, res) => {
  const id = Number(req.params.id);
  const result = await pool.query(
    "UPDATE alerts SET reviewed = true WHERE id = $1 RETURNING *",
    [id],
  );
  if (result.rows.length === 0) {
    return res.status(404).json({ error: "Alert not found" });
  }
  res.json(result.rows[0]);
});

app.post("/alerts", async (req, res) => {
  const { title, severity } = req.body;
  const result = await pool.query(
    "INSERT INTO alerts (title, severity, count, reviewed, source, time) VALUES ($1, $2, 1, false, 'manual entry', 'just now') RETURNING *",
    [title, severity],
  );
  res.status(201).json(result.rows[0]);
});

app.listen(4000, () => {
  console.log("Alert API running at http://localhost:4000");
});
