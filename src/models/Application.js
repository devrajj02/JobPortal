const mongoose = require('mongoose');
const applicationSchema = new  mongoose.Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  job: { type: Schema.Types.ObjectId, ref: 'Job', required: true },
  resumeUrl: { type: String }, // snapshot of resume at time of apply
  coverLetter: { type: String },
  status: { type: String, enum: ['submitted','reviewing','rejected','accepted'], default: 'submitted' },
  appliedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Application', applicationSchema);
