const express = require('express');
const router = express.Router();

const tripsController = require('../controllers/trips');

// Define routes for our trips endpoint
router.route('/trips')
    .get(tripsController.tripsList); // GET method routes tripsList

router.route('/trips/:tripCode')
    .get(tripsController.tripsFindByCode); // GET method routes tripsFindByCode

module.exports = router;
