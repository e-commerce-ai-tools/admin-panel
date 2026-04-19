import axios from "axios";
import store from "../redux/store";

export const apiClient = axios.create({
  baseURL: `${process.env.REACT_APP_BACKEND_URL}/api`,
  headers: {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "*",
  },
  validateStatus: (status) => status < 500 || 600 <= status,
});

apiClient.interceptors.request.use((config) => {
  const { auth } = store.getState();

  if (auth.accessToken) {
    config.headers["Authorization"] = `bearer ${auth.accessToken}`;
  }

  return config;
}, Promise.reject);
