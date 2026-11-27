const express = require("express");
const app = express();
const predictionRoutes = require("./routes/prediction.routes");


// Middleware para interpretar peticiones JSON
app.use(express.json());

// Registrar rutas
app.use("/", predictionRoutes);


module.exports = app;