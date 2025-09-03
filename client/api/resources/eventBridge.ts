import { getHttp } from "../http";
import { PATHS } from "../paths";

export type Query = Record<string, any> | undefined;

export async function listEventBridges(query?: Query) {
  const http = getHttp();
  const res = await http.get(PATHS.eventBridge.base, { params: query });
  return res.data;
}

export async function getEventBridge(id: string | number) {
  const http = getHttp();
  const res = await http.get(PATHS.eventBridge.byId(id));
  return res.data;
}

export async function createEventBridge(payload: any) {
  const http = getHttp();
  const res = await http.post(PATHS.eventBridge.base, payload);
  return res.data;
}

export async function updateEventBridge(id: string | number, payload: any) {
  const http = getHttp();
  const res = await http.put(PATHS.eventBridge.byId(id), payload);
  return res.data;
}

export async function deleteEventBridge(id: string | number) {
  const http = getHttp();
  const res = await http.delete(PATHS.eventBridge.byId(id));
  return res.data;
}
