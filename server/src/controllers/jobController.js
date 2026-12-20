const Job = require('../models/Job');
const Company = require('../models/Company');

exports.createJob = async (req, res, next) => {
  try {
    const company = await Company.findOne({ userId: req.user._id });
    if (!company) {
      return res.status(404).json({ message: 'Company profile not found' });
    }

    const job = await Job.create({ companyId: company._id, ...req.body });
    res.status(201).json(job);
  } catch (error) {
    next(error);
  }
};

exports.getJobs = async (req, res, next) => {
  try {
    let query = {};

    if (req.user?.role === 'company') {
      const company = await Company.findOne({ userId: req.user._id });
      if (company) {
        query.companyId = company._id;
      }
    }

    const jobs = await Job.find(query).populate('companyId', 'companyName location website description');
    res.json(jobs);
  } catch (error) {
    next(error);
  }
};

exports.getJobById = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id).populate('companyId', 'companyName location website description');
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }
    res.json(job);
  } catch (error) {
    next(error);
  }
};

exports.updateJob = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    const company = await Company.findOne({ userId: req.user._id });
    if (!company || job.companyId.toString() !== company._id.toString()) {
      return res.status(403).json({ message: 'You can only update your own jobs' });
    }

    const updatedJob = await Job.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true });
    res.json(updatedJob);
  } catch (error) {
    next(error);
  }
};

exports.deleteJob = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    const company = await Company.findOne({ userId: req.user._id });
    if (!company || job.companyId.toString() !== company._id.toString()) {
      return res.status(403).json({ message: 'You can only delete your own jobs' });
    }

    await job.remove();
    res.json({ message: 'Job deleted' });
  } catch (error) {
    next(error);
  }
};
