const axios = require("axios");

exports.convert = async (req, res) => {
  const { from, to, amount } = req.query;

  if (!from || !to || !amount) {
    return res.status(400).json({ error: "from, to, and amount are required" });
  }

  try {
    const url = `https://api.exchangerate.host/convert?from=${from}&to=${to}&amount=${amount}`;
    const response = await axios.get(url);

    if (!response.data || response.data.error) {
      return res.status(500).json({
        error: "Failed to convert",
        details: response.data.error || "Unknown error"
      });
    }

    return res.json({
      from,
      to,
      amount,
      result: response.data.result
    });

  } catch (err) {
    return res.status(500).json({
      error: "Currency API request failed",
      details: err.response?.data || err.message,
    });
  }
};
