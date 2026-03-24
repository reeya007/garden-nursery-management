const Plant = require('../models/Plant');

// GET all plants
const getPlants = async (req, res) => {
  try {
    const plants = await Plant.find()
      .populate('category', 'name')      // fetch category name
      .populate('supplier', 'name')      // fetch supplier name
      .sort({ createdAt: -1 });
    res.json(plants);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET single plant
const getPlantById = async (req, res) => {
  try {
    const plant = await Plant.findById(req.params.id)
      .populate('category', 'name')
      .populate('supplier', 'name');
    if (!plant) {
      return res.status(404).json({ message: 'Plant not found' });
    }
    res.json(plant);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST create plant
const createPlant = async (req, res) => {
  try {
    const plant = await Plant.create(req.body);
    res.status(201).json(plant);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// PUT update plant
const updatePlant = async (req, res) => {
  try {
    const plant = await Plant.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!plant) {
      return res.status(404).json({ message: 'Plant not found' });
    }
    res.json(plant);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE plant
const deletePlant = async (req, res) => {
  try {
    const plant = await Plant.findByIdAndDelete(req.params.id);
    if (!plant) {
      return res.status(404).json({ message: 'Plant not found' });
    }
    res.json({ message: 'Plant deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET low stock plants
const getLowStockPlants = async (req, res) => {
  try {
    // find plants where stock is less than or equal to lowStockAlert
    const plants = await Plant.find({
      $expr: { $lte: ['$stock', '$lowStockAlert'] }
    }).populate('category', 'name');
    res.json(plants);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getPlants,
  getPlantById,
  createPlant,
  updatePlant,
  deletePlant,
  getLowStockPlants
};