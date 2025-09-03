import { USE_MOCKS } from "@/api/mockToggle";
import { getHttp } from "@/api";
import { PATHS } from "@/api/paths";
import { TRANSFERS } from "@/data/transfers";

export type Transfer = (typeof TRANSFERS)[number];

export async function listTransfers(): Promise<Transfer[]> {
  if (USE_MOCKS) return TRANSFERS;
  const http = getHttp();
  const res = await http.get(PATHS.transfers.base);
  const rows = Array.isArray(res.data) ? res.data : [];
  return rows as Transfer[];
}
