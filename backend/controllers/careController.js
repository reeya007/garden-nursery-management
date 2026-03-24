const CareSchedule = require('../models/CareSchedule');

// GET all care schedules
const getCareSchedules = async (req, res) => {
  try {
    const schedules = await CareSchedule.find()
      .populate('plant', 'name')
      .populate('assignedTo', 'name')
      .sort({ scheduledDate: 1 });  // earliest first
    res.json(schedules);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST create care schedule
const createCareSchedule = async (req, res) => {
  try {
    const schedule = await CareSchedule.create({
      ...req.body,
      assignedTo: req.user.id
    });
    res.status(201).json(schedule);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// PUT update care schedule status
const updateCareSchedule = async (req, res) => {
  try {
    const schedule = await CareSchedule.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!schedule) {
      return res.status(404).json({ message: 'Schedule not found' });
    }
    res.json(schedule);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE care schedule
const deleteCareSchedule = async (req, res) => {
  try {
    const schedule = await CareSchedule.findByIdAndDelete(req.params.id);
    if (!schedule) {
      return res.status(404).json({ message: 'Schedule not found' });
    }
    res.json({ message: 'Schedule deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getCareSchedules,
  createCareSchedule,
  updateCareSchedule,
  deleteCareSchedule
};