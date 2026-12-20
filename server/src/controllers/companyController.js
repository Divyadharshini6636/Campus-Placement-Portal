const Company = require('../models/Company');

exports.createProfile = async (req, res, next) => {
  try {
    const existing = await Company.findOne({ userId: req.user._id });
    if (existing) {
      return res.status(400).json({ message: 'Company profile already exists' });
    }

    const profile = await Company.create({ userId: req.user._id, ...req.body });
    res.status(201).json(profile);
  } catch (error) {
    next(error);
  }
};

exports.getProfile = async (req, res, next) => {
  try {
    const profile = await Company.findOne({ userId: req.user._id });
    if (!profile) {
      return res.status(404).json({ message: 'Company profile not found' });
    }
    res.json(profile);
  } catch (error) {
    next(error);
  }
};
