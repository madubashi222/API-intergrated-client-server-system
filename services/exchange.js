const axios = require('axios');

exports.convertCurrency = async (from, to, amount) => {
  try {
    const API_KEY = process.env.EXCHANGE_API_KEY;

    const url = `https://v6.exchangerate-api.com/v6/${API_KEY}/latest/${from}`;
    const { data } = await axios.get(url);

    const rate = data.conversion_rates[to];
    const converted = (amount * rate).toFixed(2);

    return { converted, rate };

  } catch (err) {
    return { error: "Currency conversion failed", details: err.message };
  }
};
