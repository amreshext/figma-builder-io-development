import { loadOpenAPISpec, requestByOperationId, getOperations } from "./openapiClient";

export const POL_SWAGGER_URL = "https://cdn.builder.io/o/assets%2F301537f991204cd1977ca873fb38fc27%2F7d0599afb5b344888c6a017e6f6f8afc?alt=media&token=670f7805-6871-423c-980b-49aed3159070&apiKey=301537f991204cd1977ca873fb38fc27";

export async function initPolApi(swaggerUrl: string = POL_SWAGGER_URL) {
  await loadOpenAPISpec(swaggerUrl);
}

export function listPolOperations() {
  return getOperations();
}

export async function callPol<T = any>(operationId: string, options?: {
  pathParams?: Record<string, any>;
  query?: Record<string, any>;
  body?: any;
  headers?: Record<string, string>;
  config?: any;
}) {
  return requestByOperationId<T>(operationId, options);
}
