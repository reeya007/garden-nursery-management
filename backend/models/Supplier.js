const mongoose = require('mongoose');

const supplierSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    lowercase: true
  },
  phone: {
    type: String
  },
  address: {
    type: String
  },
  productsSupplied: {
    type: String    // brief description of what they supply
  },
  rating: {
    type: Number,
    min: 1,
    max: 5,
    default: 3
  }
}, { timestamps: true });

module.exports = mongoose.model('Supplier', supplierSchema);