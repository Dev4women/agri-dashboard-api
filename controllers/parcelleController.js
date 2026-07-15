const Parcelle = require("../models/Parcelle");

// GET /parcelles — récupérer toutes les parcelles de l'utilisateur connecté
async function getParcelles(req, res) {
  try {
    const parcelles = await Parcelle.find({ user: req.user.userId }).sort({ createdAt: -1 });
    res.json(parcelles);
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur : " + err.message });
  }
}

// GET /parcelles/:id
async function getParcelleById(req, res) {
  try {
    const parcelle = await Parcelle.findOne({ _id: req.params.id, user: req.user.userId });
    if (!parcelle) {
      return res.status(404).json({ message: "Parcelle not found" });
    }
    res.json(parcelle);
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur : " + err.message });
  }
}

// POST /parcelles
async function createParcelle(req, res) {
  try {
    const { nom, wilaya, culture, surface, sousSerre, arbresOmbrage, irrigation } = req.body;
    const newParcelle = new Parcelle({
      user: req.user.userId,
      nom,
      wilaya,
      culture,
      surface,
      sousSerre,
      arbresOmbrage,
      irrigation,
    });
    await newParcelle.save();
    res.status(201).json(newParcelle);
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur : " + err.message });
  }
}

// PUT /parcelles/:id
async function updateParcelle(req, res) {
  try {
    const { nom, wilaya, culture, surface, sousSerre, arbresOmbrage, irrigation } = req.body;
    const updatedParcelle = await Parcelle.findOneAndUpdate(
      { _id: req.params.id, user: req.user.userId },
      { nom, wilaya, culture, surface, sousSerre, arbresOmbrage, irrigation },
      { new: true }
    );
    if (!updatedParcelle) {
      return res.status(404).json({ message: "Parcelle not found" });
    }
    res.json(updatedParcelle);
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur : " + err.message });
  }
}

// DELETE /parcelles/:id
async function deleteParcelle(req, res) {
  try {
    const deleted = await Parcelle.findOneAndDelete({ _id: req.params.id, user: req.user.userId });
    if (!deleted) {
      return res.status(404).json({ message: "Parcelle not found" });
    }
    res.json({ message: "Parcelle deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur : " + err.message });
  }
}

module.exports = { getParcelles, getParcelleById, createParcelle, updateParcelle, deleteParcelle };