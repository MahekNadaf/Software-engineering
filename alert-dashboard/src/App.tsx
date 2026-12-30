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

  function markReviewed(id: number) {
    fetch(`http://localhost:4000/alerts/${id}/reviewed`, { method: "PATCH" })
      .then((res) => res.json())
      .then((updated) => {
        setAlerts(alerts.map((a) => (a.id === id ? updated : a)));
      });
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

      {loading && <p>Loading alerts from server...</p>}

      {!loading && alerts.length === 0 && (
        <p>
          No alerts loaded. Is the backend running? Start it with: node
          server.js
        </p>
      )}

      {selected && (
        <section className="summary-panel">
          <h3>{selected.title}</h3>
          <p>
            This is a {selected.severity} severity alert from {selected.source},
            seen {selected.count} times, {selected.time}.
            {selected.severity === "critical" &&
              " Handle this first — it may be a real attack."}
            {selected.severity === "high" &&
              " Investigate today — repeated activity can mean someone is probing."}
            {selected.severity === "medium" &&
              " Check when you can — unusual, but not urgent yet."}
            {selected.severity === "low" &&
              " Low risk — review in routine checks."}
          </p>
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
                onClick={() => setSelected(a)}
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
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
