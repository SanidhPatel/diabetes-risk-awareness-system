import api from "./api";

// Diabetes assessment API calls.
export const assessmentService = {
  create: (payload) => api.post("/assessments", payload).then((r) => r.data),
  list: () => api.get("/assessments").then((r) => r.data),
  get: (id) => api.get(`/assessments/${id}`).then((r) => r.data),
  remove: (id) => api.delete(`/assessments/${id}`).then((r) => r.data),
};
