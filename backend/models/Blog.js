const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
  page: { 
    type: String, 
    required: true,
    enum: ['home', 'yourself', 'earth', 'stocks', 'generosity']
  },
  title: { type: String, required: true },
  excerpt: { type: String, required: true },
  content: { type: String, required: true },
  image: { type: String },
  author: { type: String, default: 'The Village Investors' },
  tags: [{ type: String }],
  importantLinks: [{ 
    label: { type: String },
    url: { type: String }
  }],
  featured: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true },
  order: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Blog', blogSchema);
