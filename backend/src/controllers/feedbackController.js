const Feedback = require('../models/Feedback');

// @desc    Submit new feedback
// @route   POST /api/feedbacks
// @access  Private
const createFeedback = async (req, res) => {
    try {
        const { rating, comment } = req.body;

        const feedback = new Feedback({
            user: req.user._id,
            rating,
            comment
        });

        const createdFeedback = await feedback.save();
        res.status(201).json(createdFeedback);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all feedbacks
// @route   GET /api/feedbacks
// @access  Public
const getFeedbacks = async (req, res) => {
    try {
        const feedbacks = await Feedback.find({}).populate('user', 'name profilePicture');
        res.json(feedbacks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createFeedback,
    getFeedbacks
};
