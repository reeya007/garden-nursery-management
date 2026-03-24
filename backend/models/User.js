const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['admin', 'staff'],  // only these two roles allowed
    default: 'staff'
  }
}, { timestamps: true });  // adds createdAt and updatedAt automatically

module.exports = mongoose.model('User', userSchema);