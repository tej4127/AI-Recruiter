const Job = require("../models/Job");

// Create Job (HR)
exports.createJob = async (req, res) => {
  const { title, description } = req.body;

  const job = new Job({ title, description });
  await job.save();

  res.json(job);
};

// Get all jobs
exports.getJobs = async (req, res) => {
  const jobs = await Job.find().sort({ createdAt: -1 });
  res.json(jobs);
};