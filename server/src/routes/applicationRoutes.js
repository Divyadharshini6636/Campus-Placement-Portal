const express = require('express');
const { createApplication, getStudentApplications, getCompanyApplications, getAdminApplications, updateApplicationStatus } = require('../controllers/applicationController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/', protect, authorizeRoles('student'), createApplication);
router.get('/student', protect, authorizeRoles('student'), getStudentApplications);
router.get('/company', protect, authorizeRoles('company'), getCompanyApplications);
router.get('/admin', protect, authorizeRoles('admin'), getAdminApplications);
router.patch('/:id/status', protect, authorizeRoles('company', 'admin'), updateApplicationStatus);

module.exports = router;
