// Handle user ratings for classes
const RatingModel = require('../models/RatingModel');

// Read ratings for the signed-in user or teacher request.
async function getRatings(req, res) {
    try {
        const ratings = await RatingModel.getAllRatings(req.user.id);

        res.status(200).json(ratings);
    } catch (error) {
        console.error('Get ratings error:', error);

        res.status(500).json({
            error: 'Failed to retrieve ratings'
        });
    }
}

// Create a new rating for a class.
async function createRating(req, res) {
    try {
        const { classId, lesson, engagement, overall, feedback } = req.body;

        // Reject missing classes and scores outside the 1-to-5 range.
        if (
            !classId ||
            !Number.isInteger(Number(classId)) ||
            ![lesson, engagement, overall].every(
                (value) => Number.isInteger(Number(value)) &&
                    Number(value) >= 1 &&
                    Number(value) <= 5
            )
        ) {
            return res.status(400).json({
                error: 'Please provide a class and ratings between 1 and 5'
            });
        }

        const rating = await RatingModel.createRating(
            req.user.id,
            Number(classId),
            Number(lesson),
            Number(engagement),
            Number(overall),
            feedback || ''
        );

        res.status(201).json(rating);
    } catch (error) {
        if (error.code === '23505') {
            return res.status(409).json({
                error: 'You have already rated this class. You can edit your existing rating instead.'
            });
        }

        console.error('Create rating error:', error);

        res.status(500).json({
            error: 'Failed to create rating'
        });
    }
}

// Update an existing rating for a class.
async function updateRating(req, res) {
    try {
        const { lesson, engagement, overall, feedback } = req.body;

        if (
            ![lesson, engagement, overall].every(
                (value) =>
                    Number.isInteger(Number(value)) &&
                    Number(value) >= 1 &&
                    Number(value) <= 5
            )
        ) {
            return res.status(400).json({
                error: 'Ratings must be between 1 and 5'
            });
        }

        // The model checks ownership so users can only change their own rating.
        const rating = await RatingModel.updateRating(
            req.params.id,
            req.user.id,
            Number(lesson),
            Number(engagement),
            Number(overall),
            feedback || ''
        );

        if (!rating) {
            return res.status(404).json({
                error: 'Rating not found or you do not own this rating'
            });
        }

        res.status(200).json(rating);
    } catch (error) {
        res.status(500).json({
            error: 'Failed to update rating'
        });
    }
}

// Delete an existing rating for a class.
async function deleteRating(req, res) {
    try {
        // The model deletes only a rating owned by the signed-in user.
        const rating = await RatingModel.deleteRating(
            req.params.id,
            req.user.id
        );

        if (!rating) {
            return res.status(404).json({
                error: 'Rating not found or you do not own this rating'
            });
        }

        res.status(200).json({
            message: 'Rating deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            error: 'Failed to delete rating'
        });
    }
}

module.exports = {
    getRatings,
    createRating,
    updateRating,
    deleteRating
};
