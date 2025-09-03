export const API_BASE_URL: string | undefined =
  (import.meta as any).env?.VITE_API_BASE_URL || undefined;
export const OPENAPI_URL: string | undefined =
  (import.meta as any).env?.VITE_OPENAPI_URL ||
  "https://cdn.builder.io/o/assets%2F301537f991204cd1977ca873fb38fc27%2F6a07142b4df949e19ac6c0772053eb63?alt=media&token=7163d642-6f84-4d48-a0f1-15de01bb1499&apiKey=301537f991204cd1977ca873fb38fc27";
