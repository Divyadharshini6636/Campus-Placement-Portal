const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  companyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true },
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  requiredSkills: [{ type: String, trim: true }],
  qualification: { type: String, default: '' },
  package: { type: String, default: '' },
  location: { type: String, default: '' },
  jobType: { type: String, default: '' },
  lastDate: { type: Date }
}, { timestamps: true });

module.exports = mongoose.model('Job', jobSchema);
