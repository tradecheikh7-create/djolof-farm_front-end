import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

// Instance axios avec configuration de base
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercepteur pour ajouter le token automatiquement
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// API Produits
export const productsAPI = {
  getAll: () => api.get('/api/products'),
  getBySlug: (slug) => api.get(`/api/products/${slug}`),
  create: (data) => api.post('/api/products', data),
  update: (slug, data) => api.put(`/api/products/${slug}`, data),
  delete: (slug) => api.delete(`/api/products/${slug}`),
};

// API Authentification
export const authAPI = {
  register: (data) => api.post('/api/auth/register', data),
  login: (data) => api.post('/api/auth/login', data),
  getProfile: () => api.get('/api/auth/profile'),
  updateProfile: (data) => api.put('/api/auth/profile', data),
};

// API Commandes
export const ordersAPI = {
  create: (data) => api.post('/api/orders', data),
  getAll: () => api.get('/api/orders'),
  getById: (id) => api.get(`/api/orders/${id}`),
  updateStatus: (id, status) => api.patch(`/api/orders/${id}/status`, { status }),
  updateNotes: (id, notes) => api.patch(`/api/orders/${id}/notes`, { admin_notes: notes }),
  cancel: (id) => api.patch(`/api/orders/${id}/cancel`),
};

// API Catégories
export const categoriesAPI = {
  getAll: () => api.get('/api/categories'),
  getBySlug: (slug) => api.get(`/api/categories/${slug}`),
  create: (data) => api.post('/api/categories', data),
  update: (slug, data) => api.put(`/api/categories/${slug}`, data),
  delete: (slug) => api.delete(`/api/categories/${slug}`),
};

export default api;