const mongoose = require("mongoose");

const parcelleSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    nom: {
      type: String,
      required: true,
    },
    wilaya: {
      type: String,
      required: true,
    },
    culture: {
      type: String,
      required: true,
    },
    surface: {
      type: Number,
      required: true,
    },
    sousSerre: {
      type: Boolean,
      default: false,
    },
    arbresOmbrage: {
      type: Boolean,
      default: false,
    },
    irrigation: {
      type: String,
      enum: ["goutte-a-goutte", "aspersion", "aucune"],
      default: "aucune",
    },
  },
  {
    timestamps: true,
  }
);

const Parcelle = mongoose.model("Parcelle", parcelleSchema);

module.exports = Parcelle;