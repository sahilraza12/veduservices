import axios from "axios";

const API_URL =
  import.meta.env.VITE_API_BASE_URL ||
  import.meta.env.VITE_API_URL ||
  "http://localhost:5000/api/v1";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("vedu_admin_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const submitEnquiry = async (payload) => {
  const { data } = await api.post("/enquiries", payload);
  return data;
};

export const fetchAllEnquiries = async () => {
  const { data } = await api.get("/enquiries");
  return data;
};

export const updateEnquiryStatus = async (id, status) => {
  const { data } = await api.patch(`/enquiries/${id}/status`, { status });
  return data;
};

export const deleteEnquiry = async (id) => {
  const { data } = await api.delete(`/enquiries/${id}`);
  return data;
};

export const loginAdmin = async (credentials) => {
  const { data } = await api.post("/admin/login", credentials);
  return data;
};
