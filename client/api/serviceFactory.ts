import { getOperations, request } from "./openapiClient";
import { getAllOperationMeta } from "./endpoints";

function toSafeName(id: string) {
  return id.replace(/[^a-zA-Z0-9_$]/g, "_");
}

export function createServicesByTag() {
  const ops = getOperations();
  const meta = getAllOperationMeta();
  const byTag: Record<string, Record<string, any>> = {};

  for (const [operationId, op] of Object.entries(ops)) {
    const tags = op.tags && op.tags.length ? op.tags : ["default"];
    for (const tag of tags) {
      if (!byTag[tag]) byTag[tag] = {};
      const fnName = toSafeName(operationId);
      const m = meta[operationId];
      if (!m) continue;
      byTag[tag][fnName] = (options?: {
        pathParams?: Record<string, any>;
        query?: Record<string, any>;
        body?: any;
        headers?: Record<string, string>;
        config?: any;
      }) => request(m.path, m.method, options);
    }
  }
  return byTag;
}
