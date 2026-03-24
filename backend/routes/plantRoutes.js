const express = require('express');
const router = express.Router();
const {
  getPlants,
  getPlantById,
  createPlant,
  updatePlant,
  deletePlant,
  getLowStockPlants
} = require('../controllers/plantController');
const { protect } = require('../middleware/authMiddleware');

router.get('/lowstock', protect, getLowStockPlants);
router.get('/', protect, getPlants);
router.get('/:id', protect, getPlantById);
router.post('/', protect, createPlant);
router.put('/:id', protect, updatePlant);
router.delete('/:id', protect, deletePlant);

module.exports = router;