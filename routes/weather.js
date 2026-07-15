const express = require("express");
const router = express.Router();
const { getWeather } = require("../controllers/weatherController");
const authMiddleware = require("../middleware/auth");

router.get("/:wilaya", authMiddleware, getWeather);

module.exports = router;