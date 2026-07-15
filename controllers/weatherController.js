const axios = require("axios");

// GET /weather/:wilaya — récupérer la météo pour une wilaya
async function getWeather(req, res) {
  try {
    const { wilaya } = req.params;
    const apiKey = process.env.OPENWEATHER_API_KEY;

    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/forecast`,
      {
        params: {
          q: `${wilaya},DZ`,
          appid: apiKey,
          units: "metric",
          lang: "fr",
        },
      }
    );

    res.json(response.data);
  } catch (err) {
    res.status(500).json({ message: "Erreur météo : " + err.message });
  }
}

module.exports = { getWeather };