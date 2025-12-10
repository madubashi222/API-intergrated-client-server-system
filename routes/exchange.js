const express = require("express");
const axios = require("axios");
const router = express.Router();

router.get("/", async (req, res) => {
  const { from, to, amount } = req.query;
  const apiKey = process.env.EXCHANGE_API_KEY;

  console.log("💱 EXCHANGE REQUEST:", from, to, amount);

  if (!apiKey) {
    return res.status(500).json({ error: "Exchange API key missing in .env" });
  }

  if (!from || !to || !amount) {
    return res.status(400).json({ error: "from, to, and amount are required" });
  }

  try {
    const url = `http://api.exchangeratesapi.io/v1/convert?access_key=${apiKey}&from=${from}&to=${to}&amount=${amount}`;

    console.log("🔗 Exchange API URL:", url);

    const response = await axios.get(url);

    return res.json(response.data);
  } catch (err) {
    console.log("❌ EXCHANGE ERROR:");
    console.log(err.response?.data || err.message);

    return res.status(500).json({
      error: "Exchange API request failed",
      details: err.response?.data || err.message,
    });
  }
});

module.exports = router;
