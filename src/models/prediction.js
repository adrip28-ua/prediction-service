'use strict'

const mongoose = require('mongoose');
const Schema = mongoose.Schema;


const PredictionSchema = new Schema({
    features: { type: [Number], required: true },
    prediction: { type: Number, required: true },
    featureCount: { type: Number, required: true },
    source: String,
    latencyMs: { type: Number, required: true }
});


module.exports = mongoose.model('Prediction', PredictionSchema);