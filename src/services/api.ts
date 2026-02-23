import axios from "axios";

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3000";

export const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use((config) => {
  if (config.data instanceof FormData) {
    config.headers?.delete?.("Content-Type");
    config.headers?.delete?.("content-type");
    return config;
  }

  if (config.headers && !config.headers.has?.("Content-Type")) {
    config.headers.set?.("Content-Type", "application/json");
  }

  return config;
});
