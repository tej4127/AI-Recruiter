const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: {
    type: String,
    enum: ["HR", "Candidate"],
    default: "Candidate"
  }
});

module.exports = mongoose.model("User", userSchema);