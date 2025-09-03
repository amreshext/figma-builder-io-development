import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from "axios";

// Simple axios instance. Base URL will be configured dynamically by OpenAPI loader if desired
let instance: AxiosInstance | null = null;

export function getHttp(): AxiosInstance {
  if (instance) return instance;

  instance = axios.create({
    // baseURL will be set by setBaseURL when OpenAPI spec is loaded
    timeout: 30000,
    headers: {
      "Content-Type": "application/json",
    },
  });

  // Request interceptor (add auth headers etc. here)
  instance.interceptors.request.use((config) => {
    return config;
  });

  // Response interceptor (centralize error handling)
  instance.interceptors.response.use(
    (response: AxiosResponse) => response,
    (error) => {
      // You can map errors here as needed
      return Promise.reject(error);
    }
  );

  return instance;
}

export function setBaseURL(baseURL: string) {
  const http = getHttp();
  http.defaults.baseURL = baseURL;
}

export type HttpRequestConfig = AxiosRequestConfig;
