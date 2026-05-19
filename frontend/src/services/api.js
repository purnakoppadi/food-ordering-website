// =============================================
// 📁 services/api.js — Axios API Helper
// =============================================
// This file creates a pre-configured Axios instance
// that all our components will use to talk to the backend.
//
// WHY USE THIS?
// Instead of writing "http://localhost:5000/api" in every
// component, we set it up ONCE here. If the backend URL
// changes, we only update it in ONE place!
//
// It also automatically attaches the JWT token to every
// request so logged-in users are identified.
// =============================================

import axios from 'axios';

// Create an Axios instance with the backend URL as base
const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// =============================================
// REQUEST INTERCEPTOR
// =============================================
// This runs BEFORE every request is sent.
// It checks if the user has a JWT token stored in
// localStorage, and if so, attaches it to the request
// headers. This way, the backend knows who is making
// the request.
// =============================================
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

// =============================================
// RESPONSE INTERCEPTOR
// =============================================
// This runs AFTER every response is received.
// If the server returns a 401 (Unauthorized) error,
// it means the token is expired or invalid.
// We clear the token and redirect to login.
// =============================================
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      // Only redirect if not already on login page
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default api;
