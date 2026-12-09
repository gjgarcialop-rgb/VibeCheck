const express = require('express');
const router = express.Router();

const AdviceController = require('../controllers/AdviceController');

router.get('/', AdviceController.getAdvices);

module.exports = router;