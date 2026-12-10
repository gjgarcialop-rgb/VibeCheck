const express = require('express');
const router = express.Router();

const RatingController = require('../controllers/RatingController');
const authMiddleware = require('../middlewares/authMiddleware');
const teacherMiddleware = require('../middlewares/teacherMiddleware');

// Both checks are required: the caller must be signed in and have a teacher role.
router.get(
    '/ratings',
    authMiddleware,
    teacherMiddleware,
    RatingController.getRatings
);

module.exports = router;