import {
  loadOpenAPISpec,
  requestByOperationId,
  getOperations,
} from "./openapiClient";
import { OPENAPI_URL } from "./constants";
import { createServicesByTag } from "./serviceFactory";

export async function initPolApi(swaggerUrl: string = OPENAPI_URL!) {
  await loadOpenAPISpec(swaggerUrl);
}

export function listPolOperations() {
  return getOperations();
}

export function buildPolServicesByTag() {
  return createServicesByTag();
}

export async function callPol<T = any>(
  operationId: string,
  options?: {
    pathParams?: Record<string, any>;
    query?: Record<string, any>;
    body?: any;
    headers?: Record<string, string>;
    config?: any;
  },
) {
  return requestByOperationId<T>(operationId, options);
}
