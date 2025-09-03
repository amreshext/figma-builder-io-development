import { getHttp } from "../http";
import { PATHS } from "../paths";

export type Query = Record<string, any> | undefined;

export async function listPaymentWorkflows(query?: Query) {
  const http = getHttp();
  const res = await http.get(PATHS.paymentWorkflow.base, { params: query });
  return res.data;
}

export async function getPaymentWorkflow(id: string | number) {
  const http = getHttp();
  const res = await http.get(PATHS.paymentWorkflow.byId(id));
  return res.data;
}

export async function createPaymentWorkflow(payload: any) {
  const http = getHttp();
  const res = await http.post(PATHS.paymentWorkflow.base, payload);
  return res.data;
}

export async function updatePaymentWorkflow(id: string | number, payload: any) {
  const http = getHttp();
  const res = await http.put(PATHS.paymentWorkflow.byId(id), payload);
  return res.data;
}

export async function deletePaymentWorkflow(id: string | number) {
  const http = getHttp();
  const res = await http.delete(PATHS.paymentWorkflow.byId(id));
  return res.data;
}
