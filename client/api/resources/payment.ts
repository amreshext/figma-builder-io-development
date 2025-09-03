import { getHttp } from "../http";
import { PATHS } from "../paths";

export type Query = Record<string, any> | undefined;

export async function listPayments(query?: Query) {
  const http = getHttp();
  const res = await http.get(PATHS.payments.base, { params: query });
  return res.data;
}

export async function getPayment(id: string | number) {
  const http = getHttp();
  const res = await http.get(PATHS.payments.byId(id));
  return res.data;
}

export async function createPayment(payload: any) {
  const http = getHttp();
  const res = await http.post(PATHS.payments.base, payload);
  return res.data;
}

export async function updatePayment(id: string | number, payload: any) {
  const http = getHttp();
  const res = await http.put(PATHS.payments.byId(id), payload);
  return res.data;
}

export async function deletePayment(id: string | number) {
  const http = getHttp();
  const res = await http.delete(PATHS.payments.byId(id));
  return res.data;
}

export async function capturePayment(id: string | number, payload?: any) {
  const http = getHttp();
  const res = await http.post(PATHS.payments.capture(id), payload);
  return res.data;
}

export async function refundPayment(id: string | number, payload?: any) {
  const http = getHttp();
  const res = await http.post(PATHS.payments.refund(id), payload);
  return res.data;
}

export async function getPaymentStatus(id: string | number) {
  const http = getHttp();
  const res = await http.get(PATHS.payments.status(id));
  return res.data;
}
