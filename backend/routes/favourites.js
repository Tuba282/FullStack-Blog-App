import express from 'express';
const router = express.Router();
import Favourite from '../models/Favourite.js';
import Blog from '../models/Blog.js';
import auth from '../middleware/auth.js';

// Get user's favourite blogs
router.get('/', auth, async (req, res) => {
  try {
    const favourites = await Favourite.find({ user: req.user._id })
      .populate({
        path: 'blog',
        populate: { path: 'author', select: 'name email' }
      })
      .sort({ createdAt: -1 });

    const blogs = favourites.map(fav => fav.blog).filter(blog => blog !== null);

    res.json(blogs);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Check if blog is favourited
router.get('/check/:blogId', auth, async (req, res) => {
  try {
    const favourite = await Favourite.findOne({
      user: req.user._id,
      blog: req.params.blogId
    });

    res.json({ isFavourite: !!favourite });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Add blog to favourites
router.post('/:blogId', auth, async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.blogId);

    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    if (blog.author.toString() === req.user._id.toString()) {
      return res.status(400).json({ message: 'Cannot favourite your own blog' });
    }

    const existingFavourite = await Favourite.findOne({
      user: req.user._id,
      blog: req.params.blogId
    });

    if (existingFavourite) {
      return res.status(400).json({ message: 'Blog already in favourites' });
    }

    const favourite = new Favourite({
      user: req.user._id,
      blog: req.params.blogId
    });

    await favourite.save();

    res.status(201).json({ message: 'Added to favourites' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Remove blog from favourites
router.delete('/:blogId', auth, async (req, res) => {
  try {
    const favourite = await Favourite.findOneAndDelete({
      user: req.user._id,
      blog: req.params.blogId
    });

    if (!favourite) {
      return res.status(404).json({ message: 'Favourite not found' });
    }

    res.json({ message: 'Removed from favourites' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;