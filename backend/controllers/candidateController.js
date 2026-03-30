const fs = require("fs");
const pdfParse = require("pdf-parse");
const Candidate = require("../models/Candidate");
const Job = require("../models/Job");
const evaluateCandidate = require("../services/aiService");

// 🔹 Apply Job
exports.applyJob = async (req, res) => {
  try {
    const { name, email, jobId } = req.body;

    const job = await Job.findById(jobId);

    const fileBuffer = fs.readFileSync(req.file.path);
    const pdfData = await pdfParse(fileBuffer);

    const aiResponse = await evaluateCandidate(
      job.description,
      pdfData.text
    );

    let parsed;

    try {
      parsed = JSON.parse(
        aiResponse.replace(/```json|```/g, "").trim()
      );
    } catch (err) {
      return res.status(500).json({ message: "AI parsing failed" });
    }

    // ✅ Safe defaults
    parsed = {
      score: parsed.score || 0,
      skills: parsed.skills || [],
      explanation: parsed.explanation || "",
      strengths: parsed.strengths || [],
      weaknesses: parsed.weaknesses || [],
      questions: parsed.questions || [],
      recommendation: parsed.recommendation || "Review Required"
    };

    // ✅ NO AUTO DECISION (HR decides)
    const candidate = new Candidate({
      name,
      email,
      jobId,
      analysis: parsed,
      status: "Pending"
    });

    await candidate.save();
    fs.unlinkSync(req.file.path);

    res.json(parsed);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Apply failed" });
  }
};

// 🔹 Get candidates by job
exports.getCandidatesByJob = async (req, res) => {
  const data = await Candidate.find({
    jobId: req.params.jobId
  }).sort({ createdAt: -1 });

  res.json(data);
};

// 🔹 HR updates status
exports.updateCandidateStatus = async (req, res) => {
  const { status } = req.body;

  const updated = await Candidate.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true }
  );

  res.json(updated);
};