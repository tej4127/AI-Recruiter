import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api"
});

// Jobs
export const getJobs = async () => {
  const res = await API.get("/jobs");
  return res.data;
};

export const createJob = async (data) => {
  const res = await API.post("/jobs", data);
  return res.data;
};

// Apply
export const applyJob = async (formData) => {
  const res = await API.post("/candidates/apply", formData, {
    headers: { "Content-Type": "multipart/form-data" }
  });
  return res.data;
};

// HR view
export const getCandidatesByJob = async (jobId) => {
  const res = await API.get(`/candidates/job/${jobId}`);
  return res.data;
};

// HR decision
export const updateStatus = async (id, status) => {
  await API.put(`/candidates/${id}`, { status });
};