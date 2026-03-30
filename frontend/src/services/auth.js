import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api"
});

export const login = async (data) => {
  const res = await API.post("/auth/login", data);
  return res.data;
};

export const register = async (data) => {
  const res = await API.post("/auth/register", data);
  return res.data;
};