import { getHttp } from "../http";
import { PATHS } from "../paths";

export type Query = Record<string, any> | undefined;

export async function listActivities(query?: Query) {
  const http = getHttp();
  const res = await http.get(PATHS.activities.base, { params: query });
  return res.data;
}

export async function getActivity(id: string | number) {
  const http = getHttp();
  const res = await http.get(PATHS.activities.byId(id));
  return res.data;
}

export async function createActivity(payload: any) {
  const http = getHttp();
  const res = await http.post(PATHS.activities.base, payload);
  return res.data;
}

export async function updateActivity(id: string | number, payload: any) {
  const http = getHttp();
  const res = await http.put(PATHS.activities.byId(id), payload);
  return res.data;
}

export async function deleteActivity(id: string | number) {
  const http = getHttp();
  const res = await http.delete(PATHS.activities.byId(id));
  return res.data;
}

export async function searchActivities(query?: Query) {
  const http = getHttp();
  const res = await http.get(PATHS.activities.search, { params: query });
  return res.data;
}

export async function getActivityStats(query?: Query) {
  const http = getHttp();
  const res = await http.get(PATHS.activities.stats, { params: query });
  return res.data;
}
