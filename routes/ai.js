const express = require("express");
const router = express.Router();
const { getRecommandation } = require("../controllers/aiController");
const authMiddleware = require("../middleware/auth");

router.post("/recommandation", authMiddleware, getRecommandation);

module.exports = router;