// controllers/weatherController.js
const weather = require("../services/weather");

exports.getWeather = async (req, res) => {
  const city = req.query.city || "Colombo";
  const result = await weather.getWeather(city);
  res.json(result);
};
