const { Pool } = require('pg');
require('dotenv').config();

// Reuse a pool of PostgreSQL connections across Neon database
const pool = new Pool({
    connectionString: process.env.DATABASE_URL
});

module.exports = pool;