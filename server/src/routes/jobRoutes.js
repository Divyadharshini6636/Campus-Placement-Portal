const express = require('express');
const { createJob, getJobs, getJobById, updateJob, deleteJob } = require('../controllers/jobController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/', protect, authorizeRoles('company'), createJob);
router.get('/', getJobs);
router.get('/:id', getJobById);
router.put('/:id', protect, authorizeRoles('company'), updateJob);
router.delete('/:id', protect, authorizeRoles('company'), deleteJob);

module.exports = router;
