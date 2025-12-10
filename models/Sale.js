const mongoose = require('mongoose');

const saleSchema = new mongoose.Schema({
  item: { type: mongoose.Schema.Types.ObjectId, ref: 'Item', required: true },
  quantity: { type: Number, required: true },
  soldAt: { type: Date, default: Date.now },
  priceAtSale: Number,
  currency: String
});

module.exports = mongoose.model('Sale', saleSchema);
