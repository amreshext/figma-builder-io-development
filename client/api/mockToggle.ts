export const USE_MOCKS =
  String((import.meta as any).env?.VITE_USE_MOCKS || "false").toLowerCase() ===
  "true";
export function useMocks() {
  return USE_MOCKS;
}
