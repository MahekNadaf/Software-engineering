const pool = require("./db");

async function setup() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS alerts (
      id SERIAL PRIMARY KEY,
      title TEXT NOT NULL,
      severity TEXT NOT NULL,
      count INTEGER NOT NULL DEFAULT 1,
      reviewed BOOLEAN NOT NULL DEFAULT false,
      source TEXT,
      time TEXT
    )
  `);
  console.log("alerts table ready");

  const existing = await pool.query("SELECT COUNT(*) FROM alerts");
  if (Number(existing.rows[0].count) === 0) {
    await pool.query(`
      INSERT INTO alerts (title, severity, count, reviewed, source, time) VALUES
      ('Malware detected', 'critical', 1, false, 'endpoint-07 · Windows Defender', '2 min ago'),
      ('Admin account created', 'critical', 1, false, 'identity-service · admin panel', '9 min ago'),
      ('Failed login attempts', 'high', 42, false, 'auth-service · 192.168.1.42', '18 min ago'),
      ('Port scan detected', 'high', 27, false, 'firewall · external IP', '31 min ago'),
      ('Suspicious file download', 'high', 5, false, 'endpoint-12 · browser', '44 min ago'),
      ('Password changed', 'medium', 8, false, 'account · j.lee@company.com', '1 hr ago'),
      ('VPN login from new country', 'medium', 2, false, 'vpn-gateway · Berlin, DE', '2 hrs ago'),
      ('New device login', 'low', 3, false, 'mobile app · iPhone 15 · Berlin, DE', '3 hrs ago'),
      ('Software update available', 'low', 12, false, 'endpoint-07 · system', '5 hrs ago'),
      ('Backup completed', 'low', 1, false, 'backup-service · daily job', '6 hrs ago')
    `);
    console.log("10 alerts inserted");
  } else {
    console.log("alerts already exist, skipping insert");
  }

  const result = await pool.query(
    "SELECT id, title, severity FROM alerts ORDER BY id",
  );
  console.log(result.rows);
  await pool.end();
}

setup();
