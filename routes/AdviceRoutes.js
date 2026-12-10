const express = require('express');
const router = express.Router();

const AdviceController = require('../controllers/AdviceController');

router.get('/', AdviceController.getAdvice);

module.exports = router;
