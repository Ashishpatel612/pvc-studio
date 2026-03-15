const express = require('express');
const router = express.Router();
const {
    createEnquiry,
    getEnquiries,
    updateEnquiryStatus
} = require('../controllers/enquiryController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/')
    .post(protect, createEnquiry)
    .get(protect, admin, getEnquiries);

router.route('/:id')
    .put(protect, admin, updateEnquiryStatus);

module.exports = router;
