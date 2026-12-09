const pool = require('../config/database');

async function createRating(userId, classId, lesson, engagement, overall, feedback) {
 const result = await pool.query(
        `INSERT INTO ratings
         (user_id, class_id, lesson_rating, engagement_rating, overall_rating, feedback)
         VALUES ($1, $2, $3, $4, $5, $6)
         RETURNING *`,
        [userId, classId, lesson, engagement, overall, feedback]
    );

    return result.rows[0];
}

async function getAllRatings() {
    const result = await pool.query(
    `SELECT
            ratings.id,
            ratings.class_id,
            ratings.lesson_rating,
            ratings.engagement_rating,
            ratings.overall_rating,
            ratings.feedback,
            ratings.created_at,
            classes.class_name
         FROM ratings
         JOIN classes ON ratings.class_id = classes.id
         ORDER BY ratings.created_at DESC`
    );

    return result.rows;
}

async function updateRating(id, userId, lesson, engagement, overall, feedback) {
    const result = await pool.query(
        `UPDATE ratings
         SET lesson_rating = $1,
             engagement_rating = $2,
             overall_rating = $3,
             feedback = $4
         WHERE id = $5 AND user_id = $6
         RETURNING *`,
        [lesson, engagement, overall, feedback, id, userId]
    )
    return result.rows[0];

}

async function deleteRating(id, userId) {
    const result = await pool.query(
        `DELETE FROM ratings
         WHERE id = $1 AND user_id = $2
         RETURNING *`,
        [id, userId]
    );

    return result.rows[0];
}

module.exports = {
    createRating,
    getAllRatings,
    updateRating,
    deleteRating
}