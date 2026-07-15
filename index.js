require("dotenv").config();
const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const cors = require("cors");
const authRouter = require("./routes/auth");
const parcellesRouter = require("./routes/parcelles");
const weatherRouter = require("./routes/weather");
const aiRouter = require("./routes/ai");

const app = express();
const PORT = process.env.PORT || 3001;

// CORS
app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:5174", "http://localhost:5175", "https://agri-dashboard-frontend.onrender.com"],
  credentials: true,
}));

// Middleware
app.use(express.json());

// Routes
app.use("/auth", authRouter);
app.use("/parcelles", parcellesRouter);
app.use("/weather", weatherRouter);
app.use("/ai", aiRouter);

// Connexion MongoDB puis démarrage serveur
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connecté à MongoDB");
    app.listen(PORT, () => {
      console.log(`Serveur lancé sur http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Erreur de connexion MongoDB :", err.message);
    process.exit(1);
  });