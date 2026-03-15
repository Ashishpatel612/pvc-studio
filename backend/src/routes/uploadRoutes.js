const express = require('express');
const router = express.Router();
const { upload } = require('../config/cloudinary');
const { protect } = require('../middleware/authMiddleware');

// @desc    Upload an image or video
// @route   POST /api/upload
// @access  Private
router.post('/', protect, upload.single('media'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: 'Please upload a file' });
    }

    // Return the Cloudinary URL
    res.json({
        message: 'File uploaded successfully',
        url: req.file.path
    });
});

module.exports = router;
