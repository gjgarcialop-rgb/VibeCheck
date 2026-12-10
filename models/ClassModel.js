const pool = require('../config/database');

// Read classes in ID order for the selection lists.
async function getAllClasses() {
    const result = await pool.query(
        'SELECT * FROM classes ORDER BY id'
    );

    return result.rows;
}

module.exports = {
    getAllClasses
};