
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import loginRoutes from "./routes/login_routes.js";

dotenv.config();

const app = express();

// Middleware JSON
app.use(express.json());

// Routes d'authentification
app.use("/", loginRoutes);

// Connexion MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/DB_CATALOGUE")
    .then(() => console.log("MongoDB connecté"))
    .catch((error) => console.log("Erreur MongoDB :", error));

// Démarrer le serveur
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
