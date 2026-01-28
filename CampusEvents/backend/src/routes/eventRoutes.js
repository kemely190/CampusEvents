const express = require('express');
const router = express.Router();

const eventController = require('../controllers/eventController');

router.get('/events', eventController.index);
router.post('/events', eventController.store);
router.get('/users/:id/events', eventController.eventsByUser);
router.put('/events/:id', eventController.update);
router.delete('/events/:id', eventController.destroy);

module.exports = router;


