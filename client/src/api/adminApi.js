import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api/v1';

const getAuthHeaders = () => {
  const token = localStorage.getItem('solver_admin_token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const authLogin = async (email, password) => {
  const res = await axios.post(`${API_BASE}/auth/login`, { email, password });
  return res.data;
};

export const authMe = async () => {
  const res = await axios.get(`${API_BASE}/auth/me`, { headers: getAuthHeaders() });
  return res.data;
};

// Services
export const getServices = async () => {
  const res = await axios.get(`${API_BASE}/services`);
  return res.data.data;
};

export const createService = async (payload) => {
  const res = await axios.post(`${API_BASE}/services`, payload, { headers: getAuthHeaders() });
  return res.data.data;
};

export const deleteService = async (id) => {
  const res = await axios.delete(`${API_BASE}/services/${id}`, { headers: getAuthHeaders() });
  return res.data;
};

// Portfolio
export const getPortfolio = async () => {
  const res = await axios.get(`${API_BASE}/portfolio`);
  return res.data.data;
};

export const createPortfolio = async (payload) => {
  const res = await axios.post(`${API_BASE}/portfolio`, payload, { headers: getAuthHeaders() });
  return res.data.data;
};

export const deletePortfolio = async (id) => {
  const res = await axios.delete(`${API_BASE}/portfolio/${id}`, { headers: getAuthHeaders() });
  return res.data;
};

// Testimonials
export const getTestimonials = async () => {
  const res = await axios.get(`${API_BASE}/testimonials`);
  return res.data.data;
};

export const createTestimonial = async (payload) => {
  const res = await axios.post(`${API_BASE}/testimonials`, payload, { headers: getAuthHeaders() });
  return res.data.data;
};

export const deleteTestimonial = async (id) => {
  const res = await axios.delete(`${API_BASE}/testimonials/${id}`, { headers: getAuthHeaders() });
  return res.data;
};

// Contacts
export const getContacts = async () => {
  const res = await axios.get(`${API_BASE}/contact`, { headers: getAuthHeaders() });
  return res.data.data;
};

export const deleteContact = async (id) => {
  const res = await axios.delete(`${API_BASE}/contact/${id}`, { headers: getAuthHeaders() });
  return res.data;
};

// Subscribers
export const getSubscribers = async () => {
  const res = await axios.get(`${API_BASE}/newsletter`, { headers: getAuthHeaders() });
  return res.data.data;
};

export default {
  authLogin,
  authMe,
  getServices,
  createService,
  deleteService,
  getPortfolio,
  createPortfolio,
  deletePortfolio,
  getTestimonials,
  createTestimonial,
  deleteTestimonial,
  getContacts,
  deleteContact,
  getSubscribers,
};
