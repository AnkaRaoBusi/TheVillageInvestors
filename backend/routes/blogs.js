const express = require('express');
const router = express.Router();
const Blog = require('../models/Blog');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');

// Get blogs by page (public)
router.get('/page/:page', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 100;
    const blogs = await Blog.find({ page: req.params.page, isActive: true })
      .sort({ order: 1, createdAt: -1 }).limit(limit);
    res.json(blogs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get single blog (public)
router.get('/:id', async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Blog not found' });
    res.json(blog);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all blogs (admin)
router.get('/', auth, async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ page: 1, order: 1, createdAt: -1 });
    res.json(blogs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create blog (admin)
router.post('/', auth, upload.single('image'), async (req, res) => {
  try {
    let links = [];
    if (req.body.importantLinks) {
      try { links = JSON.parse(req.body.importantLinks); } catch(e) {}
    }
    let tags = [];
    if (req.body.tags) {
      try { tags = JSON.parse(req.body.tags); } catch(e) { tags = req.body.tags.split(',').map(t=>t.trim()); }
    }
    const blog = new Blog({
      ...req.body,
      tags,
      importantLinks: links,
      image: req.file ? `/uploads/${req.file.filename}` : req.body.image
    });
    await blog.save();
    res.status(201).json(blog);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update blog (admin)
router.put('/:id', auth, upload.single('image'), async (req, res) => {
  try {
    const update = { ...req.body };
    if (req.file) update.image = `/uploads/${req.file.filename}`;
    if (update.importantLinks) {
      try { update.importantLinks = JSON.parse(update.importantLinks); } catch(e) {}
    }
    if (update.tags) {
      try { update.tags = JSON.parse(update.tags); } catch(e) { update.tags = update.tags.split(',').map(t=>t.trim()); }
    }
    const blog = await Blog.findByIdAndUpdate(req.params.id, update, { new: true });
    res.json(blog);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete blog (admin)
router.delete('/:id', auth, async (req, res) => {
  try {
    await Blog.findByIdAndDelete(req.params.id);
    res.json({ message: 'Blog deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
