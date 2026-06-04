const { json } = require("express");

const tripsEndpoint = 'http://localhost:3000/api/trips';

const options = {
  method: 'GET',
  headers: {
    'Accept': 'application/json'
  }
}

// var fs = require('fs');
// var trips = JSON.parse(fs.readFileSync('./data/trips.json', 'utf8'));

/* Get Travel View */
// const travel = (req, res) => {
//  res.render('travel', {title: "Travlr Getaways", trips});
//};

/* Get Travel View */
const travel = async function(req, res, next) { 
  //console.log('Travel Controller Begin');
  await fetch(tripsEndpoint, options)
    .then(res => res.json())
    .then(json => {

      // console.log(json);
      let message = null;
      if (!(json instanceof Array)){
        message = 'API lookup error';
        json = [];
      }
      else {
        if (!json.length) {
          message = 'No trips exist in our database';
        }
      }
      res.render('travel', {title: "Travlr Getaways", trips: json, message});
    })
    .catch(err => res.status(500).send(err.message));
  // console.log('Travel Controller after render');
};

module.exports = {
  travel
};