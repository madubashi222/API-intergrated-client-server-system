const express = require("express");
const axios = require("axios");
const router = express.Router();

router.get("/", async (req, res) => {
    const city = req.query.city;
    const API_KEY = "71f1bde880364310a21115018250912";

    console.log("🌦️ WEATHER REQUEST:", city);

    if (!city) {
        return res.status(400).json({ error: "City is required" });
    }

    const url = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${encodeURIComponent(city)}&aqi=no`;
    console.log("🔗 Weather API URL:", url);

    try {
        const response = await axios.get(url);
        console.log("✅ WEATHER SUCCESS");
        return res.json(response.data);   // <-- IMPORTANT
    } catch (err) {
        console.log("❌ WEATHER ERROR:", err.response?.data || err.message);
        return res.status(500).json({ error: "Weather API failed" });  // <-- IMPORTANT
    }
});

module.exports = router;
