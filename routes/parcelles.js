const express = require("express");
const router = express.Router();
const { getParcelles, getParcelleById, createParcelle, updateParcelle, deleteParcelle } = require("../controllers/parcelleController");
const authMiddleware = require("../middleware/auth");

router.get("/", authMiddleware, getParcelles);
router.get("/:id", authMiddleware, getParcelleById);
router.post("/", authMiddleware, createParcelle);
router.put("/:id", authMiddleware, updateParcelle);
router.delete("/:id", authMiddleware, deleteParcelle);

module.exports = router;