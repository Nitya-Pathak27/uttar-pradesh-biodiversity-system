const mongoose = require('mongoose');

const speciesSchema = new mongoose.Schema({
    name: {type: String, required: true},          //common name
    scientificName: {type: String},          // Scientific name
    type: {                                         // Category
        type: String,
        enum: ["mammal", "bird", "reptile", "insect", "plant", "aquatic"],
        required: true
    },
    habitat: {type: String},                             //where it lives
    location: {type: String},                            // Region/ District
    status: {type: String, default: "Least Concern"},           // Conservation status
    description: {type: String},                         // Short description
    imageUrl: {type: String}                            //optional image link
});

module.exports = mongoose.model('Species', speciesSchema);