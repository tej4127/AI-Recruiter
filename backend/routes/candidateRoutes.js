const express = require("express");
const router = express.Router();
const multer = require("multer");

const {
  applyJob,
  getCandidatesByJob,
  updateCandidateStatus
} = require("../controllers/candidateController");

const upload = multer({ dest: "uploads/" });

// Apply job
router.post("/apply", upload.single("resume"), applyJob);

// Get candidates for job
router.get("/job/:jobId", getCandidatesByJob);

// HR decision
router.put("/:id", updateCandidateStatus);

module.exports = router;