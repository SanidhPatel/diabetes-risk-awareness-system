import axios from "axios";

// One axios instance for the whole app.
// Vite proxies "/api" to the Node backend (see vite.config.js).
const api = axios.create({ baseURL: "/api" });

// Attach the saved JWT to every request.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Turn backend error responses into simple Error messages.
api.interceptors.response.use(
  (res) => res,
  (error) => {
    const message = error.response?.data?.error || error.message || "Something went wrong";
    return Promise.reject(new Error(message));
  }
);

export default api;
