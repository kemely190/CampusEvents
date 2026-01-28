const express = require('express');
const router = express.Router();

const userController = require('../controllers/userController');

router.get('/users', userController.index);
router.post('/users', userController.store);
router.get('/users/:id/metrics', userController.metrics);

module.exports = router;




