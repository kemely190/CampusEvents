const express = require('express');
const router = express.Router();

const subscriptionController = require('../controllers/subscriptionController');

router.post('/subscriptions', subscriptionController.store);
router.get('/subscriptions/user/:id', subscriptionController.listByUser);

module.exports = router;
