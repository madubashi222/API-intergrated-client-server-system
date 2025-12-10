const express = require('express');
const { body, validationResult } = require('express-validator');
const Item = require('../models/Item');
const Sale = require('../models/Sale');
const { checkLowStockAndAlert } = require('../utils/alerts');
const router = express.Router();

// Middleware to require app API key for non-authenticated endpoints
router.use(async (req, res, next) => {
  if (req.isAuthenticated && req.isAuthenticated()) return next();
  const key = req.headers['x-api-key'] || req.query.api_key;
  if (key && key === process.env.APP_API_KEY) return next();
  console.log('Unauthorized request:', req.method, req.originalUrl, req.headers);
  return res.status(401).json({ error: 'Authentication required (OAuth or API key)' });
});

// Create item
router.post('/',
  body('sku').notEmpty(),
  body('name').notEmpty(),
  body('price').isNumeric(),
  async (req, res, next) => {
    console.log('POST /inventory body:', req.body);
    console.log('POST /inventory headers:', req.headers);
    
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      console.log('Validation errors:', errors.array());
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const data = req.body;
      const item = new Item(data);
      const savedItem = await item.save();
      console.log('Item saved:', savedItem);
      res.status(201).json(savedItem);
    } catch (err) {
      console.error('Error saving item:', err);
      next(err);
    }
  }
);

// Read all items
router.get('/', async (req, res, next) => {
  try {
    const items = await Item.find().lean();
    res.json(items);
  } catch (err) { 
    console.error('Error fetching items:', err);
    next(err); 
  }
});

// Read single item
router.get('/:id', async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json(item);
  } catch (err) { 
    console.error('Error fetching item:', err);
    next(err); 
  }
});

// Update item
router.put('/:id',
  body('price').optional().isNumeric(),
  async (req, res, next) => {
    try {
      const item = await Item.findByIdAndUpdate(req.params.id, {
        ...req.body,
        updatedAt: new Date()
      }, { new: true });
      if (!item) return res.status(404).json({ error: 'Not found' });
      res.json(item);
    } catch (err) { 
      console.error('Error updating item:', err);
      next(err); 
    }
  }
);

// Delete item
router.delete('/:id', async (req, res, next) => {
  try {
    const item = await Item.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json({ deleted: true });
  } catch (err) { 
    console.error('Error deleting item:', err);
    next(err); 
  }
});

// Sale endpoint
router.post('/sale',
  body('itemId').notEmpty(),
  body('quantity').isInt({ min: 1 }),
  async (req, res, next) => {
    console.log('POST /inventory/sale body:', req.body);
    try {
      const { itemId, quantity } = req.body;
      const item = await Item.findById(itemId);
      if (!item) return res.status(404).json({ error: 'Item not found' });
      if (item.quantity < quantity) return res.status(400).json({ error: 'Insufficient stock' });

      item.quantity -= quantity;
      await item.save();

      const sale = new Sale({
        item: item._id,
        quantity,
        priceAtSale: item.price,
        currency: item.currency
      });
      await sale.save();

      await checkLowStockAndAlert(item);

      res.json({ sale, item });
    } catch (err) { 
      console.error('Error recording sale:', err);
      next(err); 
    }
  }
);

module.exports = router;
