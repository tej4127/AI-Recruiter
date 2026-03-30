const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");
require("dotenv").config();

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("Mongo Connected");

    const existing = await User.findOne({ email: "hr@gmail.com" });

    if (!existing) {
      const hashed = await bcrypt.hash("123456", 10);

      await User.create({
        name: "HR Admin",
        email: "hr@gmail.com",
        password: hashed,
        role: "HR"
      });

      console.log("HR user created ✅");
    } else {
      console.log("HR already exists");
    }

    process.exit();
  })
  .catch(err => console.log(err));