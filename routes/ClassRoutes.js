const express = require('express');
const router = express.Router();

const ClassController = require('../controllers/ClassController');

// The frontend uses this route to populate class selection lists.
router.get('/', ClassController.getClasses);


module.exports = router;