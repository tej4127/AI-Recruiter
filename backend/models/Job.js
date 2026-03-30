const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    createdBy: String // HR email (optional)
  },
  { timestamps: true }
);

module.exports = mongoose.model("Job", jobSchema);