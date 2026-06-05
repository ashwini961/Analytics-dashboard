import axios from "axios";
import { COINGECKO_BASE_URL } from "@/utils/constants";

const api = axios.create({
  baseURL: COINGECKO_BASE_URL,
  timeout: 15000,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 429) {
      return new Promise((resolve) => {
        setTimeout(() => resolve(api.request(error.config)), 30000);
      });
    }
    return Promise.reject(error);
  }
);

export default api;
