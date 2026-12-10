const express = require('express');
const router = express.Router();

const AdviceController = require('../controllers/AdviceController');

// Provide the frontend with a daily advice message.
router.get('/', AdviceController.getAdvice);

module.exports = router;
