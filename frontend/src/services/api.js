import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
  timeout: 15000,
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem("fms_token");
      localStorage.removeItem("fms_user");
      window.location.href = "/login";
    }
    return Promise.reject(err);
  }
);

export const complaintsApi = {
  getAll: (params) => api.get("/complaints", { params }),
  getById: (id) => api.get(`/complaints/${id}`),
  create: (data) => api.post("/complaints", data, { headers: { "Content-Type": "multipart/form-data" } }),
  update: (id, data) => api.put(`/complaints/${id}`, data),
  delete: (id) => api.delete(`/complaints/${id}`),
  assign: (id, workerId) => api.put(`/complaints/${id}/assign`, { workerId }),
  updateStatus: (id, status, remarks) => api.put(`/complaints/${id}/status`, { status, remarks }),
  getHistory: (id) => api.get(`/complaints/${id}/history`),
  getStats: () => api.get("/complaints/stats"),
};

export const usersApi = {
  getAll: () => api.get("/users"),
  getWorkers: () => api.get("/users/workers"),
  getById: (id) => api.get(`/users/${id}`),
  update: (id, data) => api.put(`/users/${id}`, data),
  delete: (id) => api.delete(`/users/${id}`),
};

export default api;
