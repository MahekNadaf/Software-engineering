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

app.post("/alerts/:id/summary", async (req, res) => {
  const id = Number(req.params.id);
  const result = await pool.query("SELECT * FROM alerts WHERE id = $1", [id]);
  if (result.rows.length === 0) {
    return res.status(404).json({ error: "Alert not found" });
  }
  const alert = result.rows[0];

  const prompt = `You are a security assistant. Explain this alert in plain, simple words for a busy security team. Keep it under 80 words. End with "Recommended first action:" and one clear action.

Alert title: ${alert.title}
Severity: ${alert.severity}
Seen: ${alert.count} times
Source: ${alert.source}
Time: ${alert.time}`;

  let data = null;
  let aiRes = null;
  for (let attempt = 1; attempt <= 3; attempt++) {
    aiRes = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": process.env.GEMINI_API_KEY,
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
        }),
      },
    );
    data = await aiRes.json();
    console.log("Gemini status:", aiRes.status, "attempt", attempt);
    if (aiRes.status !== 503) break;
    await new Promise((resolve) => setTimeout(resolve, 2000 * attempt));
  }

  app.delete("/alerts/:id", async (req, res) => {
    const id = Number(req.params.id);
    const result = await pool.query(
      "DELETE FROM alerts WHERE id = $1 RETURNING *",
      [id],
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Alert not found" });
    }
    res.json({ deleted: result.rows[0] });
  });
  const summary =
    data.candidates?.[0]?.content?.parts?.[0]?.text ||
    "AI summary unavailable right now. Please try again in a minute.";

  res.json({ summary });
});

app.listen(4000, () => {
  console.log("Alert API running at http://localhost:4000");
});
