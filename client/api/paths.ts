export const PATHS = {
  activities: {
    base: "/activities",
    byId: (id: string | number) => `/activities/${id}`,
    search: "/activities/search",
    stats: "/activities/stats",
  },
  payments: {
    base: "/payments",
    byId: (id: string | number) => `/payments/${id}`,
    capture: (id: string | number) => `/payments/${id}/capture`,
    refund: (id: string | number) => `/payments/${id}/refund`,
    status: (id: string | number) => `/payments/${id}/status`,
  },
} as const;
