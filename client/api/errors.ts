export class ApiError extends Error {
  status?: number;
  data?: any;
  code?: string;
  constructor(message: string, status?: number, data?: any, code?: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
    this.code = code;
  }
}

export function toApiError(err: any): ApiError {
  // Axios error shape: err.response, err.request, err.message, err.code
  const isAxios = !!(err && (err.isAxiosError || err.response || err.request));
  if (!isAxios) {
    return new ApiError(
      err?.message || "Unknown error",
      undefined,
      undefined,
      err?.code,
    );
  }
  const status = err.response?.status as number | undefined;
  const data = err.response?.data;
  const code = err.code as string | undefined;
  const message =
    (typeof data === "string" && data) ||
    data?.message ||
    err.message ||
    (status ? `Request failed with status ${status}` : "Network error");
  return new ApiError(message, status, data, code);
}

export function isApiError(e: unknown): e is ApiError {
  return (
    e instanceof ApiError ||
    (typeof e === "object" && e !== null && (e as any).name === "ApiError")
  );
}
