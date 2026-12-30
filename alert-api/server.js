const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const alerts = [
  {
    id: 1,
    title: "Malware detected",
    severity: "critical",
    count: 1,
    reviewed: false,
    source: "endpoint-07 · Windows Defender",
    time: "2 min ago",
  },
  {
    id: 2,
    title: "Admin account created",
    severity: "critical",
    count: 1,
    reviewed: false,
    source: "identity-service · admin panel",
    time: "9 min ago",
  },
  {
    id: 3,
    title: "Failed login attempts",
    severity: "high",
    count: 42,
    reviewed: false,
    source: "auth-service · 192.168.1.42",
    time: "18 min ago",
  },
  {
    id: 4,
    title: "Password changed",
    severity: "medium",
    count: 8,
    reviewed: false,
    source: "account · j.lee@company.com",
    time: "1 hr ago",
  },
  {
    id: 5,
    title: "New device login",
    severity: "low",
    count: 3,
    reviewed: false,
    source: "mobile app · iPhone 15 · Berlin, DE",
    time: "3 hrs ago",
  },
];

app.get("/alerts", (req, res) => {
  res.json(alerts);
});
app.patch("/alerts/:id/reviewed", (req, res) => {
  const id = Number(req.params.id);
  const alert = alerts.find((a) => a.id === id);
  if (!alert) {
    return res.status(404).json({ error: "Alert not found" });
  }
  alert.reviewed = true;
  res.json(alert);
});
app.listen(4000, () => {
  console.log("Alert API running at http://localhost:4000");
});
