// This js file contains user model functions for database
const pool = require('../config/database');

// Create a new user in the database
async function createUser(username, email, password) {
    const result = await pool.query(
        `INSERT INTO users (username, email, password_hash)
         VALUES ($1, $2, $3)
         RETURNING id, username, email`,
        [username, email, passwordHash]
    );

    return result.rows[0];
}
// Get a user by email from the database
async function getUserByEmail(email) {
    const result = await pool.query(
        `SELECT id, username, email FROM users WHERE email = $1`,
        [email]
    );

    return result.rows[0];
}

module.exports = {
    createUser,
    getUserByEmail
};
