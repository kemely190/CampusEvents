const express = require('express');
const cors = require('cors');

const eventRoutes = require('./routes/eventRoutes');
const userRoutes = require('./routes/userRoutes');
const subscriptionRoutes = require('./routes/subscriptionRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use(eventRoutes);
app.use(userRoutes);
app.use(subscriptionRoutes);

module.exports = app;


