import { getHttp } from "../http";
import { PATHS } from "../paths";

export type Query = Record<string, any> | undefined;

export async function listPolWebApis(query?: Query) {
  const http = getHttp();
  const res = await http.get(PATHS.polWebApi.base, { params: query });
  return res.data;
}

export async function getPolWebApi(id: string | number) {
  const http = getHttp();
  const res = await http.get(PATHS.polWebApi.byId(id));
  return res.data;
}

export async function createPolWebApi(payload: any) {
  const http = getHttp();
  const res = await http.post(PATHS.polWebApi.base, payload);
  return res.data;
}

export async function updatePolWebApi(id: string | number, payload: any) {
  const http = getHttp();
  const res = await http.put(PATHS.polWebApi.byId(id), payload);
  return res.data;
}

export async function deletePolWebApi(id: string | number) {
  const http = getHttp();
  const res = await http.delete(PATHS.polWebApi.byId(id));
  return res.data;
}
