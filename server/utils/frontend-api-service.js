// Frontend API Service - Use this in your React App
// Save this as: src/services/api.js

import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Add request interceptor
api.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized
      console.error('Unauthorized access');
    }
    return Promise.reject(error);
  }
);

// ==================== USER SERVICES ====================
export const userAPI = {
  // Get all users
  getAllUsers: (page = 1, limit = 10) =>
    api.get('/users', { params: { page, limit } }),

  // Get user by ID
  getUserById: (id) => api.get(`/users/${id}`),

  // Create user
  createUser: (userData) => api.post('/users', userData),

  // Update user
  updateUser: (id, userData) => api.put(`/users/${id}`, userData),

  // Delete user
  deleteUser: (id) => api.delete(`/users/${id}`),

  // Search users
  searchUsers: (query) =>
    api.get('/users/search', { params: { q: query } }),

  // Get user statistics
  getUserStats: () => api.get('/users/stats/overview'),
};

// ==================== REGISTRATION SERVICES ====================
export const registrationAPI = {
  // Get all registrations
  getAllRegistrations: (page = 1, limit = 10) =>
    api.get('/registrations', { params: { page, limit } }),

  // Get registration by ID
  getRegistrationById: (id) => api.get(`/registrations/${id}`),

  // Create registration
  createRegistration: (registrationData) =>
    api.post('/registrations', registrationData),

  // Update registration
  updateRegistration: (id, registrationData) =>
    api.put(`/registrations/${id}`, registrationData),

  // Delete registration
  deleteRegistration: (id) => api.delete(`/registrations/${id}`),

  // Get registrations by user ID
  getRegistrationsByUserId: (userId, page = 1, limit = 10) =>
    api.get(`/registrations/user/${userId}`, { params: { page, limit } }),

  // Get registrations by status
  getRegistrationsByStatus: (status) =>
    api.get('/registrations/status', { params: { status } }),

  // Get payment statistics
  getPaymentStats: () => api.get('/registrations/stats/payment'),

  // Get event statistics
  getEventStats: () => api.get('/registrations/stats/events'),

  // Search registrations
  searchRegistrations: (q, status, startDate, endDate) =>
    api.get('/registrations/search', {
      params: { q, status, startDate, endDate },
    }),
};

// ==================== HEALTH CHECK ====================
export const healthCheck = () => api.get('/health');

export default api;
