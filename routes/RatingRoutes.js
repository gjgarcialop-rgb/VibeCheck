const express = require('express');
const router = express.Router();

const RatingController = require('../controllers/RatingController');
const authMiddleware = require('../middlewares/authMiddleware');

router.use(authMiddleware);

router.get('/', RatingController.getRatings);
router.post('/', RatingController.createRating);
router.put('/:id', RatingController.updateRating);
router.delete('/:id', RatingController.deleteRating);

module.exports = router;