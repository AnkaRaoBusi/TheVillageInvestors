const express = require('express');
const router = express.Router();
const Banner = require('../models/Banner');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');

// Get banners by page (public)
router.get('/:page', async (req, res) => {
  try {
    const banners = await Banner.find({ page: req.params.page, isActive: true }).sort('order');
    res.json(banners);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all banners (admin)
router.get('/', auth, async (req, res) => {
  try {
    const banners = await Banner.find().sort('page order');
    res.json(banners);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create banner (admin)
router.post('/', auth, upload.single('image'), async (req, res) => {
  try {
    const banner = new Banner({
      ...req.body,
      image: req.file ? `/uploads/${req.file.filename}` : req.body.image
    });
    await banner.save();
    res.status(201).json(banner);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update banner (admin)
router.put('/:id', auth, upload.single('image'), async (req, res) => {
  try {
    const update = { ...req.body };
    if (req.file) update.image = `/uploads/${req.file.filename}`;
    const banner = await Banner.findByIdAndUpdate(req.params.id, update, { new: true });
    res.json(banner);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete banner (admin)
router.delete('/:id', auth, async (req, res) => {
  try {
    await Banner.findByIdAndDelete(req.params.id);
    res.json({ message: 'Banner deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
