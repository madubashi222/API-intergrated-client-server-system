const axios = require("axios");

async function checkLowStockAndAlert(item) {
  if (item.quantity <= item.minThreshold) {
    const msg = `⚠ LOW STOCK: ${item.name} (${item.sku}) qty=${item.quantity}`;

    console.warn(msg);

    if (process.env.ALERT_WEBHOOK_URL) {
      try {
        await axios.post(process.env.ALERT_WEBHOOK_URL, { text: msg });
      } catch (err) {
        console.error("Webhook failed:", err.message);
      }
    }
  }
}

module.exports = { checkLowStockAndAlert };
