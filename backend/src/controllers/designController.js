const Design = require('../models/Design');

// @desc    Get all designs
// @route   GET /api/designs
// @access  Public
const getDesigns = async (req, res) => {
    try {
        const query = req.query.category && req.query.category !== 'All'
            ? { category: req.query.category }
            : {};

        const designs = await Design.find(query).populate('createdBy', 'name');
        res.json(designs);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single design details
// @route   GET /api/designs/:id
// @access  Public
const getDesignById = async (req, res) => {
    try {
        const design = await Design.findById(req.params.id).populate('createdBy', 'name');
        if (design) {
            res.json(design);
        } else {
            res.status(404).json({ message: 'Design not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a new design
// @route   POST /api/designs
// @access  Private/Admin
const createDesign = async (req, res) => {
    try {
        const { title, category, description, price, imageUrl, videoUrl } = req.body;

        const design = new Design({
            title,
            category,
            description,
            price,
            imageUrl,
            videoUrl: videoUrl || '',
            createdBy: req.user._id
        });

        const createdDesign = await design.save();
        res.status(201).json(createdDesign);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update a design
// @route   PUT /api/designs/:id
// @access  Private/Admin
const updateDesign = async (req, res) => {
    try {
        const { title, category, description, price, imageUrl, videoUrl } = req.body;

        const design = await Design.findById(req.params.id);

        if (design) {
            design.title = title || design.title;
            design.category = category || design.category;
            design.description = description || design.description;
            design.price = price || design.price;
            design.imageUrl = imageUrl || design.imageUrl;
            design.videoUrl = videoUrl !== undefined ? videoUrl : design.videoUrl;

            const updatedDesign = await design.save();
            res.json(updatedDesign);
        } else {
            res.status(404).json({ message: 'Design not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a design
// @route   DELETE /api/designs/:id
// @access  Private/Admin
const deleteDesign = async (req, res) => {
    try {
        const design = await Design.findById(req.params.id);

        if (design) {
            await design.deleteOne();
            res.json({ message: 'Design removed' });
        } else {
            res.status(404).json({ message: 'Design not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


module.exports = {
    getDesigns,
    getDesignById,
    createDesign,
    updateDesign,
    deleteDesign
};
