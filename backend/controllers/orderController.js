const Order = require('../models/Order');
const Plant = require('../models/Plant');

// GET all orders
const getOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('items.plant', 'name price')
      .populate('processedBy', 'name')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET single order
const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('items.plant', 'name price')
      .populate('processedBy', 'name');
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST create order (also reduces plant stock)
const createOrder = async (req, res) => {
  try {
    const { customerName, customerPhone, items } = req.body;

    let totalAmount = 0;

    // calculate total and check stock
    for (const item of items) {
      const plant = await Plant.findById(item.plant);
      if (!plant) {
        return res.status(404).json({ message: `Plant not found: ${item.plant}` });
      }
      if (plant.stock < item.quantity) {
        return res.status(400).json({
          message: `Insufficient stock for ${plant.name}. Available: ${plant.stock}`
        });
      }
      totalAmount += item.unitPrice * item.quantity;
    }

    // create the order
    const order = await Order.create({
      customerName,
      customerPhone,
      items,
      totalAmount,
      processedBy: req.user.id
    });

    // reduce stock for each plant
    for (const item of items) {
      await Plant.findByIdAndUpdate(item.plant, {
        $inc: { stock: -item.quantity }  // decrease stock
      });
    }

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// PUT update order status
const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getOrders, getOrderById, createOrder, updateOrderStatus };