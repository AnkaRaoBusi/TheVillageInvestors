const mongoose = require('mongoose');

const bannerSchema = new mongoose.Schema({
  page: { 
    type: String, 
    required: true,
    enum: ['home', 'yourself', 'earth', 'stocks', 'generosity']
  },
  title: { type: String, required: true },
  subtitle: { type: String },
  image: { type: String, required: true },
  ctaText: { type: String },
  ctaLink: { type: String },
  order: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Banner', bannerSchema);
