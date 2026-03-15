const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getUserProfile } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

router.post('/signup', registerUser);
router.post('/login', loginUser);

// Route changed to fall logically under users, sticking to plan API request style
// Exported and mounted in index.js
module.exports = router;
