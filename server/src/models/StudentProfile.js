const mongoose = require('mongoose');

const studentProfileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  phone: { type: String, default: '' },
  department: { type: String, default: '' },
  cgpa: { type: Number, default: 0 },
  skills: [{ type: String }],
  graduationYear: { type: Number, default: 2026 },
  resume: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('StudentProfile', studentProfileSchema);
