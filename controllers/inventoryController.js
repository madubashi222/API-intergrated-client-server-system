// server/controllers/inventoryController.js
const { validationResult } = require('express-validator');
const Item = require('../models/Item');
const Sale = require('../models/Sale');
const { checkLowStockAndAlert } = require('../utils/alerts');

/**
 * Create a new item
 */
async function createItem(req, res, next) {
  try {
    // express-validator errors (caller still must set validators in the route)
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const payload = req.body;
    const item = new Item(payload);
    await item.save();
    return res.status(201).json(item);
  } catch (err) {
    return next(err);
  }
}

/**
 * Get all items (records)
 */
async function getAllItems(req, res, next) {
  try {
    const items = await Item.find().lean();
    return res.json(items);
  } catch (err) {
    return next(err);
  }
}

/**
 * Get a single item by id
 */
async function getItemById(req, res, next) {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ error: 'Item not found' });
    return res.json(item);
  } catch (err) {
    return next(err);
  }
}

/**
 * Update item by id
 */
async function updateItem(req, res, next) {
  try {
    // optional validation (route can add validators)
    const update = { ...req.body, updatedAt: new Date() };
    const item = await Item.findByIdAndUpdate(req.params.id, update, { new: true, runValidators: true });
    if (!item) return res.status(404).json({ error: 'Item not found' });
    return res.json(item);
  } catch (err) {
    return next(err);
  }
}

/**
 * Delete item by id
 */
async function deleteItem(req, res, next) {
  try {
    const item = await Item.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ error: 'Item not found' });
    return res.json({ deleted: true, id: item._id });
  } catch (err) {
    return next(err);
  }
}

/**
 * Record a sale: reduce item quantity, create a Sale record,
 * and trigger low-stock alert if threshold reached.
 * Expects body: { itemId, quantity }
 */
async function recordSale(req, res, next) {
  try {
    // simple validation
    const { itemId, quantity } = req.body;
    if (!itemId) return res.status(400).json({ error: 'itemId is required' });
    const qty = parseInt(quantity, 10);
    if (!qty || qty < 1) return res.status(400).json({ error: 'quantity must be an integer >= 1' });

    const item = await Item.findById(itemId);
    if (!item) return res.status(404).json({ error: 'Item not found' });

    if (item.quantity < qty) return res.status(400).json({ error: 'Insufficient stock' });

    item.quantity -= qty;
    await item.save();

    const sale = new Sale({
      item: item._id,
      quantity: qty,
      priceAtSale: item.price,
      currency: item.currency
    });
    await sale.save();

    // check and send public alerts if needed
    await checkLowStockAndAlert(item);

    return res.json({ sale, item });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  createItem,
  getAllItems,
  getItemById,
  updateItem,
  deleteItem,
  recordSale
};
