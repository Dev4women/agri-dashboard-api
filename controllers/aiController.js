const axios = require("axios");

async function getRecommandation(req, res) {
  try {
    const { culture, surface, sousSerre, arbresOmbrage, irrigation, meteoDescription, temperature, previsions } = req.body;

    const previsionsText = previsions
      ? previsions.map((p, i) => `+${i * 3}h: ${p.temp}°C, ${p.desc}`).join(" | ")
      : "";

    const prompt = `Tu es un conseiller agricole expert en Algérie, spécialisé dans les conditions climatiques locales. Voici les informations précises d'une parcelle agricole :
- Culture : ${culture}
- Surface : ${surface} hectares
- Sous serre : ${sousSerre ? "oui" : "non"}
- Arbres d'ombrage à proximité : ${arbresOmbrage ? "oui" : "non"}
- Type d'irrigation : ${irrigation}
- Météo actuelle : ${meteoDescription}, ${temperature}°C
- Prévisions sur 24h : ${previsionsText}

Donne un conseil agricole précis, concret et actionnable (4-5 phrases maximum) pour aider l'agriculteur à protéger sa culture selon ces conditions météo actuelles et à venir. Mentionne des actions concrètes (quand irriguer, quand surveiller, mesures préventives spécifiques à cette culture et ce contexte).

IMPORTANT : réponds en 3 langues, dans cet ordre exact, séparées par le séparateur "|||" :
1. Arabe
2. Français
3. Anglais

Format de réponse attendu (respecte exactement ce format) :
[texte en arabe]|||[texte en français]|||[texte en anglais]`;

    const apiKey = process.env.GEMINI_API_KEY;
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-lite-latest:generateContent?key=${apiKey}`,
      {
        contents: [{ parts: [{ text: prompt }] }],
      }
    );

    const rawText = response.data.candidates[0].content.parts[0].text;
    const [arabe, francais, anglais] = rawText.split("|||").map((t) => t.trim());

    res.json({
      recommandation: {
        ar: arabe,
        fr: francais,
        en: anglais,
      },
    });
  } catch (err) {
    res.status(500).json({ message: "Erreur IA : " + (err.response?.data?.error?.message || err.message) });
  }
}

module.exports = { getRecommandation };