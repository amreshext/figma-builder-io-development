import type { HttpMethod } from "./openapiClient";

export type OperationMeta = { path: string; method: HttpMethod };

let byOperationId: Record<string, OperationMeta> = {};

export function setOperationMeta(operationId: string, meta: OperationMeta) {
  byOperationId[operationId] = meta;
}

export function setAllOperationMeta(map: Record<string, OperationMeta>) {
  byOperationId = { ...map };
}

export function getOperationMeta(
  operationId: string,
): OperationMeta | undefined {
  return byOperationId[operationId];
}

export function getAllOperationMeta() {
  return { ...byOperationId };
}
