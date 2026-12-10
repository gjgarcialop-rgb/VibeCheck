
const pool = require('../config/database');

async function createUser(username, email, passwordHash, role) {
    const result = await pool.query(
        `INSERT INTO users (username, email, password_hash, role)
         VALUES ($1, $2, $3, $4)
         RETURNING id, username, email, role`,
        [username, email, passwordHash, role]
    );

    return result.rows[0];
}

async function getUserByEmail(email) {
    const result = await pool.query(
        'SELECT * FROM users WHERE email = $1',
        [email]
    );

    return result.rows[0];
}

module.exports = {
    createUser,
    getUserByEmail
};
