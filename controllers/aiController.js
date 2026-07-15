const axios = require("axios");

async function getRecommandation(req, res) {
  try {
    const { culture, sousSerre, arbresOmbrage, irrigation, meteoDescription, temperature } = req.body;

    const prompt = `Tu es un conseiller agricole expert en Algérie. Voici les informations d'une parcelle agricole :
- Culture : ${culture}
- Sous serre : ${sousSerre ? "oui" : "non"}
- Arbres d'ombrage à proximité : ${arbresOmbrage ? "oui" : "non"}
- Type d'irrigation : ${irrigation}
- Météo prévue : ${meteoDescription}, température : ${temperature}°C

Donne un conseil agricole court, concret et pratique (3-4 phrases maximum) pour aider l'agriculteur à protéger sa culture selon ces conditions météo.`;

    const apiKey = process.env.GEMINI_API_KEY;
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-lite-latest:generateContent?key=${apiKey}`,
      {
        contents: [{ parts: [{ text: prompt }] }],
      }
    );

    const recommandation = response.data.candidates[0].content.parts[0].text;
    res.json({ recommandation });
  } catch (err) {
    res.status(500).json({ message: "Erreur IA : " + (err.response?.data?.error?.message || err.message) });
  }
}

module.exports = { getRecommandation };