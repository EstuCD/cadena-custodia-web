import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:4000/api/v1',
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