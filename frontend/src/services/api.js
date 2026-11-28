import axios from 'axios';

const getBaseURL = () => {
  if (import.meta.env.VITE_API_URL) return import.meta.env.VITE_API_URL;
  if (typeof window !== 'undefined' && window.location.hostname.endsWith('.app.github.dev')) {
    return `${window.location.origin.replace(/-\d+\.app\.github\.dev$/, '-4000.app.github.dev')}/api/v1`;
  }
  return 'http://localhost:4000/api/v1';
};

const apiClient = axios.create({
  baseURL: getBaseURL(),
  timeout: 8000,
  headers: { 'Content-Type': 'application/json' }
});

// Interceptor para adjuntar token de sesión en cada petición HTTP
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token_forense') || 'JWT-DEMO-PERITO-2026';
  config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default apiClient;
