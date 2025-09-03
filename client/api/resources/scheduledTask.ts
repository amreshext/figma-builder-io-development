import { getHttp } from "../http";
import { PATHS } from "../paths";

export type Query = Record<string, any> | undefined;

export async function listScheduledTasks(query?: Query) {
  const http = getHttp();
  const res = await http.get(PATHS.scheduledTask.base, { params: query });
  return res.data;
}

export async function getScheduledTask(id: string | number) {
  const http = getHttp();
  const res = await http.get(PATHS.scheduledTask.byId(id));
  return res.data;
}

export async function createScheduledTask(payload: any) {
  const http = getHttp();
  const res = await http.post(PATHS.scheduledTask.base, payload);
  return res.data;
}

export async function updateScheduledTask(id: string | number, payload: any) {
  const http = getHttp();
  const res = await http.put(PATHS.scheduledTask.byId(id), payload);
  return res.data;
}

export async function deleteScheduledTask(id: string | number) {
  const http = getHttp();
  const res = await http.delete(PATHS.scheduledTask.byId(id));
  return res.data;
}

export async function runScheduledTask(id: string | number, payload?: any) {
  const http = getHttp();
  const res = await http.post(PATHS.scheduledTask.run(id), payload);
  return res.data;
}
