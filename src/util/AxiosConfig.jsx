import axios from "axios";
import { API_BASE_URL } from "./ApiEndpoints";

const axiosConfig = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// excludeEndpoints is an array of API endpoints that do not require authentication
const excludeEndpoints = [
  "/healthCheck",
  "/register",
  "/email/activation",
  "/login",
];

// rewrite the request interceptor to add authentication token if available
axiosConfig.interceptors.request.use(
  (config) => {
    const skippedToken = excludeEndpoints.some((endpoint) =>
      config.url.includes(endpoint)
    );
    if (!skippedToken) {
      const token = localStorage.getItem("token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// rewrite the response interceptor to handle errors globally
axiosConfig.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response) {
      if (error.response.status === 401) {
        window.location.href = "/login";
      } else if (error.response.status === 500) {
        console.error("Internal Server Errorm please try again later.");
      }
    } else if (error.code === "ECONNABORTED") {
      console.error("Request timed out, please try again later.");
    }
    return Promise.reject(error);
  }
);

export default axiosConfig;
