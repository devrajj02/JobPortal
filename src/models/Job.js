const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: { type: String },
  location: { type: String },
  description: { type: String },
  createdAt: { type: Date, default: Date.now },
  closingDate: { type: Date }
});

module.exports = mongoose.model('Job', jobSchema);
