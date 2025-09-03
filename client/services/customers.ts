import { USE_MOCKS } from "@/api/mockToggle";
import { getHttp } from "@/api";
import { PATHS } from "@/api/paths";
import { CUSTOMERS } from "@/data/customers";

export type Customer = (typeof CUSTOMERS)[number];

export async function listCustomers(): Promise<Customer[]> {
  if (USE_MOCKS) return CUSTOMERS;
  const http = getHttp();
  const res = await http.get(PATHS.customers.base);
  const rows = Array.isArray(res.data) ? res.data : [];
  return rows as Customer[];
}
