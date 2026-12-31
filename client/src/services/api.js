import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api/v1",
  headers: {
    "Content-Type": "application/json",
  },
});

// Automatically attach Admin JWT token if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("vedu_admin_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const loginAdmin = async (credentials) => {
  const response = await api.post("/admin/login", credentials);
  return response.data;
};

export const submitEnquiry = async (enquiryData) => {
  const response = await api.post("/enquiries", enquiryData);
  return response.data;
};

export const fetchAllEnquiries = async () => {
  const response = await api.get("/enquiries");
  return response.data;
};

export const updateEnquiryStatus = async (id, status) => {
  const response = await api.patch(`/enquiries/${id}/status`, { status });
  return response.data;
};

export const deleteEnquiry = async (id) => {
  const response = await api.delete(`/enquiries/${id}`);
  return response.data;
};

export default api;
