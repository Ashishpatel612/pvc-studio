const express = require('express');
const router = express.Router();
const {
    getDesigns,
    getDesignById,
    createDesign,
    updateDesign,
    deleteDesign
} = require('../controllers/designController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/')
    .get(getDesigns)
    .post(protect, admin, createDesign);

router.route('/:id')
    .get(getDesignById)
    .put(protect, admin, updateDesign)
    .delete(protect, admin, deleteDesign);

module.exports = router;
