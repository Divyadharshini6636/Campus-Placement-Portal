const express = require('express');
const { getStats, getStudents, getCompanies, getJobs, getApplications } = require('../controllers/adminController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');
const router = express.Router();

router.get('/stats', protect, authorizeRoles('admin'), getStats);
router.get('/students', protect, authorizeRoles('admin'), getStudents);
router.get('/companies', protect, authorizeRoles('admin'), getCompanies);
router.get('/jobs', protect, authorizeRoles('admin'), getJobs);
router.get('/applications', protect, authorizeRoles('admin'), getApplications);

module.exports = router;
