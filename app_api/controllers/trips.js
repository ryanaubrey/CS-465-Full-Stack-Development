const mongoose = require('mongoose');
const Trip = require('../models/travlr'); // Register model
const Model = mongoose.model('trips');

// GET /trips - list all trips
// Regardless of the outcome, response must include HTML status code
// and JSON message to the requesting client

const tripsList = async (req, res) => {
    const q = await Model
        .find({}) // Return a single record
        .exec();

    // Uncommentt the following line to show results of the query in the console
    // console.log(q);

    if (!q)
    { // Database query returned no results
        return res
            .status(404)
            .json({err});
    } else { // Return resulting trip list
        res
            .status(200)
            .json(q);
    }
};

// GET /trips/:tripCode - lists a single trip
// Regardless of the outcome, response must include HTML status code
// and JSON message to the requesting client
const tripsFindByCode = async (req, res) => {
    const q = await Model
        .findOne({code: req.params.tripCode}) // Return a single record
        .exec();

    // Uncommentt the following line to show results of the query in the console
    // console.log(q);

        if (!q)
    { // Database query returned no results
        return res
            .status(404)
            .json({err});
    } else { // Return resulting trip list
        res
            .status(200)
            .json(q);
    }
};


module.exports = {
    tripsList,
    tripsFindByCode
};