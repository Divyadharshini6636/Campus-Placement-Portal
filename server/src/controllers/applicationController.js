const Application = require('../models/Application');
const Job = require('../models/Job');
const Company = require('../models/Company');
const StudentProfile = require('../models/StudentProfile');

const attachStudentProfiles = async (applications) => {
  return Promise.all(applications.map(async (application) => {
    const studentProfile = await StudentProfile.findOne({ userId: application.studentId?._id || application.studentId });
    return {
      ...application.toObject(),
      studentProfile: studentProfile ? studentProfile.toObject() : null
    };
  }));
};

exports.createApplication = async (req, res, next) => {
  try {
    const { jobId } = req.body;
    const job = await Job.findById(jobId).populate('companyId', 'companyName');

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    const existing = await Application.findOne({ studentId: req.user._id, jobId });
    if (existing) {
      return res.status(400).json({ message: 'You already applied to this job' });
    }

    const application = await Application.create({
      studentId: req.user._id,
      jobId,
      companyId: job.companyId._id,
      status: 'applied',
      appliedAt: Date.now()
    });

    const populatedApplication = await Application.findById(application._id)
      .populate('studentId', 'name email')
      .populate({
        path: 'jobId',
        populate: {
          path: 'companyId',
          select: 'companyName location'
        }
      })
      .populate('companyId', 'companyName');

    const [applicationWithProfile] = await attachStudentProfiles([populatedApplication]);
    res.status(201).json(applicationWithProfile);
  } catch (error) {
    next(error);
  }
};

exports.getStudentApplications = async (req, res, next) => {
  try {
    const applications = await Application.find({ studentId: req.user._id })
      .populate('studentId', 'name email')
      .populate('companyId', 'companyName')
      .populate({
        path: 'jobId',
        select: 'title package location jobType',
        populate: { path: 'companyId', select: 'companyName' }
      });
    const applicationsWithProfiles = await attachStudentProfiles(applications);
    res.json(applicationsWithProfiles);
  } catch (error) {
    next(error);
  }
};

exports.getCompanyApplications = async (req, res, next) => {
  try {
    const company = await Company.findOne({ userId: req.user._id });
    if (!company) {
      return res.status(404).json({ message: 'Company profile not found' });
    }

    const applications = await Application.find({ companyId: company._id })
      .populate('studentId', 'name email')
      .populate('companyId', 'companyName')
      .populate('jobId', 'title package location');
    const applicationsWithProfiles = await attachStudentProfiles(applications);
    res.json(applicationsWithProfiles);
  } catch (error) {
    next(error);
  }
};

exports.getAdminApplications = async (req, res, next) => {
  try {
    const applications = await Application.find()
      .populate('studentId', 'name email')
      .populate('companyId', 'companyName')
      .populate({
        path: 'jobId',
        select: 'title package location',
        populate: { path: 'companyId', select: 'companyName' }
      });
    const applicationsWithProfiles = await attachStudentProfiles(applications);
    res.json(applicationsWithProfiles);
  } catch (error) {
    next(error);
  }
};

exports.updateApplicationStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const allowedStatuses = ['applied', 'under review', 'accepted', 'rejected'];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const application = await Application.findById(req.params.id);
    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    if (req.user.role === 'company') {
      const company = await Company.findOne({ userId: req.user._id });
      if (!company || application.companyId?.toString() !== company._id.toString()) {
        return res.status(403).json({ message: 'You can only update applications for your own company' });
      }
    }

    application.status = status;
    await application.save();

    const updatedApplication = await Application.findById(application._id)
      .populate('studentId', 'name email')
      .populate({
        path: 'jobId',
        populate: {
          path: 'companyId',
          select: 'companyName location'
        }
      })
      .populate('companyId', 'companyName');

    const [applicationWithProfile] = await attachStudentProfiles([updatedApplication]);
    res.json(applicationWithProfile);
  } catch (error) {
    next(error);
  }
};
