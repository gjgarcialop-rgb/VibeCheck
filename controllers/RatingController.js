const RatingModel = require('../models/RatingModel');

async function getRatings(req, res) {
    try {
        const ratings = await RatingModel.getAllRatings();

        res.status(200).json(ratings);
    } catch (error) {
        res.status(500).json({
            error: 'Failed to retrieve ratings'
        });
    }
}

async function createRating(req, res) {
   try {
        const {
            userId, classId, lesson, engagement, overall, feedback
        } = req.body;

        const rating = await RatingModel.createRating(
            userId, classId, lesson, engagement, overall, feedback
        );

        res.status(201).json(rating);
    } catch (error) {
        res.status(500).json({
            error: 'Failed to create rating'
        });
    }
}

async function updateRating(req, res) {
    try {
        const { lesson, engagement, overall, feedback, userId } = req.body;

        const rating = await RatingModel.updateRating(
            req.params.id, userId, lesson, engagement, overall, feedback
        );

        if (!rating) {
            return res.status(404).json({
                error: 'Rating not found'
            });
        }

        res.status(200).json(rating);
    } catch (error) {
        res.status(500).json({
            error: 'Failed to update rating'
        });
    }
}

async function deleteRating(req, res) {
    try {
        const rating = await RatingModel.deleteRating(
            req.params.id,
            req.body.userId
        );

        if (!rating) {
            return res.status(404).json({
                error: 'Rating not found'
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