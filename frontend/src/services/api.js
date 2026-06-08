import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5001/api",
});

// 🔐 ضروري
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  console.log("TOKEN:", token); // 👈 باش نتأكدو

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default API;