const express = require('express');
const router = express.Router();

const RatingController = require('../controllers/RatingController');
const authMiddleware = require('../middlewares/authMiddleware');
const teacherMiddleware = require('../middlewares/teacherMiddleware');

router.get(
    '/ratings',
    authMiddleware,
    teacherMiddleware,
    RatingController.getRatings
);

module.exports = router;