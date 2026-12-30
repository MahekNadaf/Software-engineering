import { useState, useEffect } from "react";
import "./App.css";

type Alert = {
  id: number;
  title: string;
  severity: string;
  count: number;
  reviewed: boolean;
  source: string;
  time: string;
};

function App() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState<Alert | null>(null);
  const [aiSummary, setAiSummary] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newSeverity, setNewSeverity] = useState("medium");

  useEffect(() => {
    fetch("http://localhost:4000/alerts")
      .then((res) => res.json())
      .then((data) => {
        setAlerts(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const score: Record<string, number> = {
    critical: 4,
    high: 3,
    medium: 2,
    low: 1,
  };

  const ranked = [...alerts].sort(
    (a, b) => score[b.severity] - score[a.severity],
  );

  const visible = ranked
    .filter((a) => filter === "all" || a.severity === filter)
    .filter((a) => a.title.toLowerCase().includes(search.toLowerCase()));

  const criticalCount = alerts.filter((a) => a.severity === "critical").length;
  const highCount = alerts.filter((a) => a.severity === "high").length;
  const reviewedCount = alerts.filter((a) => a.reviewed).length;
  const mediumCount = alerts.filter((a) => a.severity === "medium").length;
  const lowCount = alerts.filter((a) => a.severity === "low").length;
  const maxCount = Math.max(criticalCount, highCount, mediumCount, lowCount, 1);
  function markReviewed(id: number) {
    fetch(`http://localhost:4000/alerts/${id}/reviewed`, { method: "PATCH" })
      .then((res) => res.json())
      .then((updated) => {
        setAlerts(alerts.map((a) => (a.id === id ? updated : a)));
      });
  }

  function getAiSummary(alert: Alert) {
    setSelected(alert);
    setAiSummary("");
    setAiLoading(true);
    fetch(`http://localhost:4000/alerts/${alert.id}/summary`, {
      method: "POST",
    })
      .then((res) => res.json())
      .then((data) => {
        setAiSummary(data.summary);
        setAiLoading(false);
      })
      .catch(() => {
        setAiSummary("Could not reach AI summary. Is backend running?");
        setAiLoading(false);
      });
  }

  function addAlert() {
    if (!newTitle.trim()) return;
    fetch("http://localhost:4000/alerts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTitle, severity: newSeverity }),
    })
      .then((res) => res.json())
      .then((created) => {
        setAlerts([...alerts, created]);
        setNewTitle("");
      });
  }
  function deleteAlert(id: number) {
    fetch(`http://localhost:4000/alerts/${id}`, { method: "DELETE" }).then(
      () => {
        setAlerts(alerts.filter((a) => a.id !== id));
      },
    );
  }
  return (
    <div className="app">
      <header className="hero">
        <p className="eyebrow">SECURITY OPERATIONS</p>
        <h1>Security Alert Dashboard</h1>
        <p>Alerts ranked by what needs attention first</p>
      </header>

      <h2 className="summary">
        {alerts.length} alerts · {criticalCount} critical · {highCount} high ·{" "}
        {reviewedCount} reviewed
      </h2>
      <section className="chart-card">
        <h3>Alerts by severity</h3>
        <div className="bar-row">
          <span>Critical</span>
          <div className="bar-track">
            <div
              className="bar critical"
              style={{ width: `${(criticalCount / maxCount) * 100}%` }}
            />
          </div>
          <strong>{criticalCount}</strong>
        </div>
        <div className="bar-row">
          <span>High</span>
          <div className="bar-track">
            <div
              className="bar high"
              style={{ width: `${(highCount / maxCount) * 100}%` }}
            />
          </div>
          <strong>{highCount}</strong>
        </div>
        <div className="bar-row">
          <span>Medium</span>
          <div className="bar-track">
            <div
              className="bar medium"
              style={{ width: `${(mediumCount / maxCount) * 100}%` }}
            />
          </div>
          <strong>{mediumCount}</strong>
        </div>
        <div className="bar-row">
          <span>Low</span>
          <div className="bar-track">
            <div
              className="bar low"
              style={{ width: `${(lowCount / maxCount) * 100}%` }}
            />
          </div>
          <strong>{lowCount}</strong>
        </div>
      </section>
      <input
        className="search"
        placeholder="Search alerts..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="filters">
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("critical")}>Critical</button>
        <button onClick={() => setFilter("high")}>High</button>
        <button onClick={() => setFilter("medium")}>Medium</button>
        <button onClick={() => setFilter("low")}>Low</button>
      </div>

      <div className="add-form">
        <input
          placeholder="New alert title..."
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
        />
        <select
          value={newSeverity}
          onChange={(e) => setNewSeverity(e.target.value)}
        >
          <option value="critical">Critical</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        <button onClick={addAlert}>Add alert</button>
      </div>

      {loading && <p>Loading alerts from server...</p>}

      {!loading && alerts.length === 0 && (
        <p>
          No alerts loaded. Is the backend running? Start it with: node
          server.js
        </p>
      )}

      {selected && (
        <section className="summary-panel">
          <h3>AI Summary — {selected.title}</h3>
          {aiLoading ? <p>AI is thinking...</p> : <p>{aiSummary}</p>}
          <button onClick={() => setSelected(null)}>Close</button>
        </section>
      )}

      <ul>
        {visible.map((a, index) => (
          <li
            key={a.id}
            className={"alert " + a.severity + (a.reviewed ? " reviewed" : "")}
          >
            <span className="rank">{index + 1}</span>
            <span>
              <strong
                onClick={() => getAiSummary(a)}
                style={{ cursor: "pointer" }}
              >
                {a.title}
              </strong>
              <small>
                {a.source} · {a.time}
              </small>
            </span>
            <span>{a.severity}</span>
            <span>{a.count} times</span>
            <button onClick={() => markReviewed(a.id)}>
              {a.reviewed ? "Reviewed" : "Mark reviewed"}
            </button>
            <button onClick={() => deleteAlert(a.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
