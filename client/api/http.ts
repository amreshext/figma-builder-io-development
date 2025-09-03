import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from "axios";

let instance: AxiosInstance | null = null;
let bearerToken: string | null = null;

export function setToken(token: string | null) {
  bearerToken = token;
  if (token) try { localStorage.setItem("auth_token", token); } catch {}
  else try { localStorage.removeItem("auth_token"); } catch {}
}

export function getToken() {
  if (bearerToken !== null) return bearerToken;
  try {
    const t = localStorage.getItem("auth_token");
    bearerToken = t;
    return t;
  } catch {
    return null;
  }
}

export function getHttp(): AxiosInstance {
  if (instance) return instance;

  const baseURL = (import.meta as any).env?.VITE_API_BASE_URL || undefined;

  instance = axios.create({
    baseURL,
    timeout: 30000,
    headers: {
      "Content-Type": "application/json",
    },
  });

  instance.interceptors.request.use((config) => {
    const token = getToken();
    if (token) {
      if (!config.headers) config.headers = {} as any;
      (config.headers as any)["Authorization"] = `Bearer ${token}`;
    }
    return config;
  });

  instance.interceptors.response.use(
    (response: AxiosResponse) => response,
    (error) => {
      // Normalize errors
      try {
        const { toApiError } = require("./errors.ts");
        return Promise.reject(toApiError(error));
      } catch {
        return Promise.reject(error);
      }
    }
  );

  return instance;
}

export type HttpRequestConfig = AxiosRequestConfig;
