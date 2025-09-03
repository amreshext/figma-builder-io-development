import { getHttp } from "./http";
import { setAllOperationMeta } from "./endpoints";

export type HttpMethod =
  | "get"
  | "post"
  | "put"
  | "patch"
  | "delete"
  | "head"
  | "options";

export type OpenAPISpec = {
  openapi?: string;
  swagger?: string;
  servers?: { url: string }[];
  basePath?: string; // swagger 2.0
  schemes?: string[]; // swagger 2.0
  host?: string; // swagger 2.0
  paths: {
    [path: string]: {
      [method in HttpMethod]?: {
        operationId?: string;
        parameters?: any[];
        requestBody?: any;
      };
    };
  };
};

export type Operation = {
  operationId: string;
  path: string;
  method: HttpMethod;
  tags?: string[];
  summary?: string;
};

let loadedSpec: OpenAPISpec | null = null;
let operationsById: Record<string, Operation> = {};

function toOperationId(path: string, method: HttpMethod, explicit?: string) {
  if (explicit && explicit.trim()) return explicit.trim();
  // derive an operationId like getUsersById from method + path
  const name = path
    .replace(/\{(.+?)\}/g, "by-$1")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  const camel = name
    .split("-")
    .filter(Boolean)
    .map((seg, i) =>
      i === 0 ? seg.toLowerCase() : seg.charAt(0).toUpperCase() + seg.slice(1),
    )
    .join("");
  return `${method.toLowerCase()}${camel.charAt(0).toUpperCase()}${camel.slice(1)}`;
}

function resolveUrl(base: string, maybeRelative: string) {
  try {
    return new URL(maybeRelative, base).toString();
  } catch {
    return maybeRelative;
  }
}

function buildBaseUrlFromSwagger2(spec: OpenAPISpec) {
  // swagger 2.0: scheme + host + basePath
  const scheme = spec.schemes?.[0] ?? "https";
  const host = spec.host ?? "";
  const basePath = spec.basePath ?? "/";
  return `${scheme}://${host}${basePath}`;
}

export async function loadOpenAPISpec(url: string): Promise<OpenAPISpec> {
  const http = getHttp();
  const res = await http.get<OpenAPISpec>(url, { baseURL: undefined });
  const spec = res.data;
  loadedSpec = spec;

  // Build operations map
  operationsById = {};
  const meta: Record<string, { path: string; method: HttpMethod }> = {};
  for (const path of Object.keys(spec.paths || {})) {
    const pathItem: any = (spec.paths as any)[path];
    for (const method of Object.keys(pathItem) as HttpMethod[]) {
      const op = pathItem[method];
      if (!op) continue;
      const operationId = toOperationId(path, method, op.operationId);
      operationsById[operationId] = {
        operationId,
        path,
        method,
        tags: op.tags,
        summary: op.summary,
      };
      meta[operationId] = { path, method };
    }
  }
  setAllOperationMeta(meta);

  return spec;
}

function fillPathParams(
  pathTemplate: string,
  pathParams?: Record<string, any>,
) {
  if (!pathParams) return pathTemplate;
  return pathTemplate.replace(/\{(.+?)\}/g, (_, key) => {
    if (!(key in pathParams)) throw new Error(`Missing path param: ${key}`);
    return encodeURIComponent(String(pathParams[key]));
  });
}

export type RequestOptions = {
  pathParams?: Record<string, any>;
  query?: Record<string, any>;
  body?: any;
  headers?: Record<string, string>;
  config?: any;
};

export async function requestByOperationId<T = any>(
  operationId: string,
  opts: RequestOptions = {},
): Promise<T> {
  if (!loadedSpec)
    throw new Error(
      "OpenAPI spec not loaded. Call loadOpenAPISpec(url) first.",
    );
  const op = operationsById[operationId];
  if (!op) throw new Error(`Operation not found: ${operationId}`);
  return request<T>(op.path, op.method, opts);
}

export async function request<T = any>(
  path: string,
  method: HttpMethod,
  opts: RequestOptions = {},
): Promise<T> {
  const http = getHttp();
  const urlPath = fillPathParams(path, opts.pathParams);
  const res = await http.request<T>({
    url: urlPath,
    method,
    params: opts.query,
    data: opts.body,
    headers: opts.headers,
    ...(opts.config || {}),
  });
  return res.data as T;
}

export function getOperations() {
  return { ...operationsById };
}

export function getSpec() {
  return loadedSpec;
}
