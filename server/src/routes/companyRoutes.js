const express = require('express');
const { createProfile, getProfile } = require('../controllers/companyController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/profile', protect, authorizeRoles('company'), createProfile);
router.get('/profile', protect, authorizeRoles('company'), getProfile);

module.exports = router;
