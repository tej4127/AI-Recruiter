const mongoose = require("mongoose");
const Job = require("./models/Job");
require("dotenv").config();

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("Mongo Connected");

    await Job.deleteMany(); // optional: clears old jobs

    const jobs = [
      {
        title: "Software Developer (MERN Stack)",
        description: "Looking for a developer skilled in MongoDB, Express, React, and Node.js. Experience with REST APIs and deployment is required."
      },
      {
        title: "Machine Learning Engineer",
        description: "Candidate should have experience in Python, NumPy, Pandas, ML algorithms, and model deployment. Knowledge of TensorFlow/PyTorch is a plus."
      },
      {
        title: "Frontend Developer",
        description: "Strong skills in HTML, CSS, JavaScript, and React. Ability to build responsive UI and optimize performance."
      },
      {
        title: "Backend Developer",
        description: "Experience with Node.js, Express, MongoDB, and API design. Knowledge of authentication and scalability is preferred."
      },
      {
        title: "Data Analyst",
        description: "Skills required: Python, SQL, Power BI/Tableau. Ability to analyze data and generate insights."
      }
    ];

    await Job.insertMany(jobs);

    console.log("Jobs inserted successfully ✅");
    process.exit();
  })
  .catch(err => console.log(err));