import axios from 'axios';

export const publicAPI = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

publicAPI.interceptors.request.use(
  (config) => config,
  (error: unknown) => Promise.reject(error),
);

publicAPI.interceptors.response.use(
  (response) => response,
  (error: unknown) => Promise.reject(error),
);
