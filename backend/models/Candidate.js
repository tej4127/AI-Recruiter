const mongoose = require("mongoose");

const candidateSchema = new mongoose.Schema(
  {
    name: String,
    email: String,

    jobId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job"
    },

    analysis: {
      score: Number,
      skills: [String],
      explanation: String,
      strengths: [String],
      weaknesses: [String],
      questions: [String],
      recommendation: String // ✅ NEW
    },

    status: {
      type: String,
      default: "Pending" // ✅ HR decides
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Candidate", candidateSchema);