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
            .json(q);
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
            .json(q);
    } else { // Return resulting trip list
        res
            .status(200)
            .json(q);
    }
};

// PUT: /trips/:tripCode - Adds a new Trip 
// Regardless of outcome, response must include HTML status code 
// and JSON message to the requesting client 
const tripsUpdateTrip = async (req, res) => {

    // Uncomment for debugging 
    console.log(req.params);
    console.log(req.body);

    const q = await Model
        .findOneAndUpdate(
            { 'code': req.params.tripCode },
            {
                code: req.body.code,
                name: req.body.name,
                length: req.body.length,
                start: req.body.start,
                resort: req.body.resort,
                perPerson: req.body.perPerson,
                image: req.body.image,
                description: req.body.description
            },
            {new: true}
        )
        .exec();

    if (!q) { // Database returned no data 
        return res
            .status(400)
            .json(q);
    } else { // Return resulting updated trip 
        return res
            .status(201)
            .json(q);
    }

    // Uncomment the following line to show results of operation 
    // on the console 
    // console.log(q); 
};

const tripsAddTrip = async(req, res) => {
    const newTrip = new Trip({
        code: req.body.code,
        name: req.body.name,
        length: req.body.length,
        start: req.body.start,
        resort: req.body.resort,
        perPerson: req.body.perPerson,
        image: req.body.image,
        description: req.body.description
    });

    const q = await newTrip.save();
    if(!q)
    {
        return res
        .status(400)
        .json(q);
    }else
    {
        return res
        .status(201)
        .json(q);
    }
}

module.exports = {
    tripsList,
    tripsFindByCode,
    tripsAddTrip,
    tripsUpdateTrip
};