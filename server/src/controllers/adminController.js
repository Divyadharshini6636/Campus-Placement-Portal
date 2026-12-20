const User = require('../models/User');
const StudentProfile = require('../models/StudentProfile');
const Company = require('../models/Company');
const Job = require('../models/Job');
const Application = require('../models/Application');

exports.getStats = async (req, res, next) => {
  try {
    const [students, companies, jobs, applications] = await Promise.all([
      User.countDocuments({ role: 'student' }),
      User.countDocuments({ role: 'company' }),
      Job.countDocuments(),
      Application.countDocuments()
    ]);

    res.json({ students, companies, jobs, applications });
  } catch (error) {
    next(error);
  }
};

exports.getStudents = async (req, res, next) => {
  try {
    const users = await User.find({ role: 'student' }).select('-password');
    const profiles = await StudentProfile.find();
    const profileMap = new Map(profiles.map((profile) => [profile.userId.toString(), profile]));

    const students = users.map((user) => {
      const profile = profileMap.get(user._id.toString()) || {};
      return { ...user.toObject(), profile };
    });

    res.json(students);
  } catch (error) {
    next(error);
  }
};

exports.getCompanies = async (req, res, next) => {
  try {
    const companies = await Company.find().populate('userId', 'name email');
    res.json(companies);
  } catch (error) {
    next(error);
  }
};

exports.getJobs = async (req, res, next) => {
  try {
    const jobs = await Job.find().populate('companyId', 'companyName location');
    res.json(jobs);
  } catch (error) {
    next(error);
  }
};

exports.getApplications = async (req, res, next) => {
  try {
    const applications = await Application.find()
      .populate('studentId', 'name email')
      .populate('jobId', 'title');
    res.json(applications);
  } catch (error) {
    next(error);
  }
};
