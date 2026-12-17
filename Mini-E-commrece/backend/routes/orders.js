const express = require('express');
const mongoose = require('mongoose');
const Product = require('../models/Product');
const { protect } = require('../middleware/auth');

const router = express.Router();
const schema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
  key: { type: String, required: true },
  request: { type: String, required: true },
  items: [{ product: mongoose.Schema.Types.ObjectId, name: String, unitCents: Number, quantity: Number }],
  subtotalCents: Number,
  taxCents: Number,
  totalCents: Number
}, { timestamps: true });
schema.index({ owner: 1, key: 1 }, { unique: true });
const Order = mongoose.model('Order', schema);

function validate({ items, expectedTotalCents } = {}) {
  if (!Number.isSafeInteger(expectedTotalCents) || expectedTotalCents < 0 ||
      !Array.isArray(items) || !items.length || items.length > 100) return null;
  const seen = new Set();
  for (const item of items) {
    if (!item || typeof item.id !== 'string' || !/^[a-f0-9]{24}$/.test(item.id) ||
        seen.has(item.id) || !Number.isSafeInteger(item.quantity) ||
        item.quantity < 1 || item.quantity > 9999) return null;
    seen.add(item.id);
  }
  return items.map(({ id, quantity }) => ({ id, quantity })).sort((a,b) => a.id.localeCompare(b.id));
}

router.get('/', protect, async (req, res, next) => {
  try {
    const orders = await Order.find({ owner: req.user.id }).select('-key -request -owner').sort('-createdAt').limit(50);
    res.json({ orders });
  } catch (err) { next(err); }
});

router.post('/', protect, async (req, res, next) => {
  const key = req.get('Idempotency-Key');
  const lines = validate(req.body);
  if (!lines || !key || !/^[a-zA-Z0-9_-]{16,80}$/.test(key)) {
    return res.status(400).json({ message: 'Check your cart and try again.' });
  }
  const owner = req.user.id;
  const request = JSON.stringify([lines, req.body.expectedTotalCents]);
  function receipt(order, status) {
    if (order.request !== request) return res.status(409).json({ message: 'This checkout already has a different order.' });
    return res.status(status).json({ orderId: order.id, totalCents: order.totalCents });
  }
  try {
    // Both the replay index and the stock mutations must be durable before success.
    await Order.init();
    const result = await mongoose.connection.transaction(async session => {
      const old = await Order.findOne({ owner, key }).session(session);
      if (old) return { order: old, status: 200 };
      let subtotalCents = 0;
      const items = [];
      for (const { id, quantity } of lines) {
        const product = await Product.findOneAndUpdate(
          { _id: id, stock: { $gte: quantity } }, { $inc: { stock: -quantity } }, { session }
        );
        if (!product) throw new RangeError('Stock changed. Check your cart before retrying.');
        const unitCents = Math.round(product.price * 100);
        if (!Number.isSafeInteger(unitCents) || unitCents < 0 || Math.abs(product.price * 100 - unitCents) > 0.000001)
          throw new RangeError('A price needs review.');
        subtotalCents += unitCents * quantity;
        items.push({ product: product.id, name: product.name, unitCents, quantity });
      }
      const taxCents = Math.round(subtotalCents / 10);
      const totalCents = subtotalCents + taxCents;
      if (!Number.isSafeInteger(totalCents) || totalCents !== req.body.expectedTotalCents)
        throw new RangeError('The total changed. Refresh products and review the new prices.');
      const order = new Order({ owner, key, request, items, subtotalCents, taxCents, totalCents });
      await order.save({ session });
      return { order, status: 201 };
    });
    return receipt(result.order, result.status);
  } catch (err) {
    if (err instanceof RangeError) return res.status(409).json({message: err.message});
    if (err.code === 11000) {
      try {
        const old = await Order.findOne({ owner, key });
        if (old) return receipt(old, 200);
      } catch (lookupError) { return next(lookupError); }
    }
    next(err);
  }
});

module.exports = router;
