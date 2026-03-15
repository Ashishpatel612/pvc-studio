const HomeImage = require('../models/HomeImage');

// @desc    Register a new home renovation image
// @route   POST /api/home-images
// @access  Private
const createHomeImage = async (req, res) => {
    try {
        const { imageUrl } = req.body;
        const isAdmin = req.user.role === 'admin';
        const homeImage = new HomeImage({
            uploadedBy: req.user._id,
            imageUrl,
            approved: isAdmin // Always true for admin uploads
        });

        const createdImage = await homeImage.save();
        res.status(201).json(createdImage);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all home images (for admin to see everything)
// @route   GET /api/home-images
// @access  Private/Admin
const getAllImages = async (req, res) => {
    try {
        const images = await HomeImage.find({}).populate('uploadedBy', 'name email').sort({ createdAt: -1 });
        res.json(images);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all approved gallery images
// @route   GET /api/home-images/approved
// @access  Public
const getApprovedImages = async (req, res) => {
    try {
        const images = await HomeImage.find({ approved: true }).populate('uploadedBy', 'name');
        res.json(images);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all pending gallery images
// @route   GET /api/home-images/pending
// @access  Private/Admin
const getPendingImages = async (req, res) => {
    try {
        const images = await HomeImage.find({ approved: false }).populate('uploadedBy', 'name');
        res.json(images);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Approve or Reject an image
// @route   PUT /api/home-images/:id
// @access  Private/Admin
const updateImageStatus = async (req, res) => {
    try {
        const { approved } = req.body;
        const image = await HomeImage.findById(req.params.id);

        if (image) {
            if (approved === false) {
                // If rejected, we might just delete it
                await image.deleteOne();
                res.json({ message: 'Image rejected and deleted' });
            } else {
                image.approved = true;
                const updatedImage = await image.save();
                res.json(updatedImage);
            }
        } else {
            res.status(404).json({ message: 'Image not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createHomeImage,
    getAllImages,
    getApprovedImages,
    getPendingImages,
    updateImageStatus
};
