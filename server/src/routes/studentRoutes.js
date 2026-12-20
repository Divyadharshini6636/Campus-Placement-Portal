const express = require('express');
const { getProfile, updateProfile } = require('../controllers/studentController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');
const router = express.Router();

router.get('/profile', protect, authorizeRoles('student'), getProfile);
router.put('/profile', protect, authorizeRoles('student'), updateProfile);

module.exports = router;
