const predictionService = require("../services/prediction.service");

// Consultar las características del modelo
function getFeatures(req, res) {
    res.json({
        features: predictionService.getFeatures(),
    });
}

// Procesar una petición de predicción
async function predict(req, res) {
    try {
        const { features } = req.body || {};
        const prediccion = await predictionService.predict(features);
        const pred = await predictionService.savePrediction(prediccion);

        res.status(201).json({
            prediction: pred.prediction,
            predictionId: pred._id,
            timestamp: new Date().toISOString(),
            latencyMs: pred.latencyMs,
        });
    } catch (error) {
        console.error(error);
        res.status(error.status || 500).json({
            error:
                error.status === 400
                    ? error.message
                    : "Error al ejecutar la predicción",
        });
    }
}

function health(req, res) {
    res.json({
        status: "ok",
        service: "prediction-service",
    });
}

function ready(req, res) {
    if (predictionService.cargado()) {
        res.json({
            ready: true,
            modelVersion: "v1.0",
        });
    } else {
        res.status(503).json({
            ready: false,
            modelVersion: "v1.0",
            message: "Model is not ready",
        });
    }
}

module.exports = {
    getFeatures,
    predict,
    health,
    ready,
};
