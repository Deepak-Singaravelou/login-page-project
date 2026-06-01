const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "userdb",
  password: "211112",
  port: 5432
});

// test connection
pool.connect((err, client, release) => {
  if (err) {
    return console.error("Error connecting to DB ❌", err.stack);
  }
  console.log("Connected to PostgreSQL ✅");
  release();
});

module.exports = pool;