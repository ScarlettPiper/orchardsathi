import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

// Request interceptor to attach JWT token and language preference
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('orchardsathi_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    const lang = localStorage.getItem('orchardsathi_lang') || 'en';
    config.headers['Accept-Language'] = lang;
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor to handle session expiration or network failures
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Clear token if expired
      localStorage.removeItem('orchardsathi_token');
      localStorage.removeItem('orchardsathi_user');
    }
    return Promise.reject(error);
  }
);

export default api;
