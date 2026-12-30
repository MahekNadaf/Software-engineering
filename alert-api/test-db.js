const pool = require("./db");

async function test() {
  const result = await pool.query("SELECT NOW()");
  console.log("Database connected at:", result.rows[0].now);
  await pool.end();
}

test();
