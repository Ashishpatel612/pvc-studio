const express = require('express');
const router = express.Router();
const {
    createHomeImage,
    getAllImages,
    getApprovedImages,
    getPendingImages,
    updateImageStatus
} = require('../controllers/homeImageController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/')
    .get(protect, admin, getAllImages)
    .post(protect, createHomeImage);

router.get('/approved', getApprovedImages);
router.get('/pending', protect, admin, getPendingImages);

router.route('/:id')
    .put(protect, admin, updateImageStatus);

module.exports = router;
