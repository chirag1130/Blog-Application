const express = require('express');
const router = express.Router();
const blogController = require('../controllers/blogController');
const authMiddleware = require('../middleware/authMiddleware');

// Get only user's own blogs
router.get('/my', authMiddleware, blogController.getMyBlogs);

// All other blog routes are protected per assignment guidelines
router.get('/', authMiddleware, blogController.getAllBlogs);
router.get('/:id', authMiddleware, blogController.getBlogById);
router.post('/', authMiddleware, blogController.createBlog);
router.put('/:id', authMiddleware, blogController.updateBlog);
router.delete('/:id', authMiddleware, blogController.deleteBlog);

module.exports = router;