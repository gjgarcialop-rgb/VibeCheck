const express = require('express');
const router = express.Router();

const ClassController = require('../controllers/ClassController');

router.get('/', ClassController.getClasses);


module.exports = router;