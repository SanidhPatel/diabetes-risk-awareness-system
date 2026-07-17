import api from "./api";

// Authentication + profile API calls.
export const authService = {
  register: (data) => api.post("/auth/register", data).then((r) => r.data),
  login: (data) => api.post("/auth/login", data).then((r) => r.data),
  getMe: () => api.get("/auth/me").then((r) => r.data),
  updateProfile: (data) => api.put("/users/profile", data).then((r) => r.data),
};
