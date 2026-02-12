import axios from "axios";

export const API_BASE_URL = "https://portfolio-api-fs6p.onrender.com";

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});
