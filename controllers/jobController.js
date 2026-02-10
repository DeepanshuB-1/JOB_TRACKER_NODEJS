const Job = require("../models/Job");

// GET all jobs
const getJobs = async (req, res) => {
  const jobs = await Job.find({ user: req.user.id });
  res.json(jobs);
};

// CREATE job
const createJob = async (req, res) => {
  const job = await Job.create({
    ...req.body,
    user: req.user.id,
  });
  res.status(201).json(job);
};

// UPDATE job
const updateJob = async (req, res) => {
  const job = await Job.findById(req.params.id);

  if (!job) {
    res.status(404);
    throw new Error("Job not found");
  }

  if (job.user.toString() !== req.user.id) {
    res.status(401);
    throw new Error("Not authorized");
  }

  const updatedJob = await Job.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(updatedJob);
};

// DELETE job
const deleteJob = async (req, res) => {
  const job = await Job.findById(req.params.id);

  if (!job) {
    res.status(404);
    throw new Error("Job not found");
  }

  if (job.user.toString() !== req.user.id) {
    res.status(401);
    throw new Error("Not authorized");
  }

  await job.deleteOne();
  res.json({ message: "Job removed" });
};

module.exports = {
  getJobs,
  createJob,
  updateJob,
  deleteJob,
};