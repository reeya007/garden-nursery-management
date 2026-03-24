const mongoose = require('mongoose');

const plantSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  species: {
    type: String,
    trim: true
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',   // links to Category collection
    required: true
  },
  supplier: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Supplier'    // links to Supplier collection
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  stock: {
    type: Number,
    required: true,
    default: 0,
    min: 0
  },
  lowStockAlert: {
    type: Number,
    default: 10        // alert when stock goes below this
  },
  healthStatus: {
    type: String,
    enum: ['Healthy', 'Needs Attention', 'Critical'],
    default: 'Healthy'
  },
  season: {
    type: String,
    enum: ['Spring', 'Summer', 'Autumn', 'Winter', 'All Season']
  },
  description: {
    type: String
  },
  image: {
    type: String       // image URL
  }
}, { timestamps: true });

module.exports = mongoose.model('Plant', plantSchema);