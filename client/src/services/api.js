import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const api = axios.create({ baseURL: API_BASE_URL });

// Attach the JWT to every request if we have one.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("nutritrack_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// If a token expires or is rejected, force the user back to login.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("nutritrack_token");
      localStorage.removeItem("nutritrack_user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (data) => api.post("/auth/register", data),
  login: (data) => api.post("/auth/login", data),
  getMe: () => api.get("/auth/me"),
};

export const userAPI = {
  updateProfile: (data) => api.put("/users/profile", data),
};

export const foodAPI = {
  addFood: (data) => api.post("/food", data),
  getToday: () => api.get("/food/today"),
  getHistory: () => api.get("/food/history"),
  updateFood: (id, data) => api.put(`/food/${id}`, data),
  deleteFood: (id) => api.delete(`/food/${id}`),
};

export const weightAPI = {
  addWeight: (data) => api.post("/weight", data),
  getHistory: () => api.get("/weight"),
  deleteWeight: (id) => api.delete(`/weight/${id}`),
};

export default api;
