import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Automatikus JWT token csatolás a kérésekhez
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('photomatch_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Válasz interceptor hibakezeléshez (pl. 401 Lejárt munkamenet)
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.warn('Lejárt vagy érvénytelen token, bejelentkezés szükséges.');
      // Opcionálisan: localStorage.removeItem('photomatch_token');
    }
    return Promise.reject(error);
  }
);
