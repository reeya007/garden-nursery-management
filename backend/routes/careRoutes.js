const express = require('express');
const router = express.Router();
const {
  getCareSchedules,
  createCareSchedule,
  updateCareSchedule,
  deleteCareSchedule
} = require('../controllers/careController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, getCareSchedules);
router.post('/', protect, createCareSchedule);
router.put('/:id', protect, updateCareSchedule);
router.delete('/:id', protect, deleteCareSchedule);

module.exports = router;