const app = require("./src/app");
require("dotenv").config();
const mongo = require("mongoose");
const predictionService = require("./src/services/prediction.service");

mongo.connect(process.env.MONGO_URI);

const PORT = process.env.PORT || 3002;

async function iniciar() {
    await predictionService.initModel();
    app.listen(PORT, () => {
        console.log(`Servidor en http://localhost:${PORT}`);
    });
}

iniciar().catch((error) => {
    console.error("Error al iniciar el servidor:", error);
    process.exit(1);
});
