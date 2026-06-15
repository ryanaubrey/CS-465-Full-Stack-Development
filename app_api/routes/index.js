const express = require('express');
const router = express.Router();

const tripsController = require('../controllers/trips');

// Define routes for our trips endpoint
router
    .route('/trips')
    .get(tripsController.tripsList) // GET method routes triplist
    .post(tripsController.tripsAddTrip) // POST method adds a trip


router
    .route('/trips/:tripCode')
    .get(tripsController.tripsFindByCode) // GET method routes tripsFindByCode
    .put(tripsController.tripsUpdateTrip);

module.exports = router;
