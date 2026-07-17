import api from "./api";

// Wearable device API calls (works with any provider).
export const wearableService = {
  connect: (provider) => api.post("/wearable/connect", { provider }).then((r) => r.data),
  disconnect: () => api.post("/wearable/disconnect").then((r) => r.data),
  getData: () => api.get("/wearable/data").then((r) => r.data),
};
