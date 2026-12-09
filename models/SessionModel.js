const pool = require('../config/database');

async function createSession(userId, tokenHash, expiresAt) {
    await pool.query(
       `INSERT INTO sessions (user_id, token_hash, expires_at)
         VALUES ($1, $2, $3)`,
        [userId, tokenHash, expiresAt]
    );
}

async function getSession(tokenHash) {
    const result = await pool.query(
         `SELECT users.id, users.username, users.email
         FROM sessions
         JOIN users ON sessions.user_id = users.id
         WHERE sessions.token_hash = $1
         AND sessions.expires_at > CURRENT_TIMESTAMP`,
        [tokenHash]
    );
    return result.rows[0];


    async function deleteSession(tokenHash) {
        await pool.query(
            `DELETE FROM sessions WHERE token_hash = $1`,
            [tokenHash]
        );
    }
}

module.exports = {
    createSession,
    getSession,
    deleteSession
};
      