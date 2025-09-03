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
  customers: {
    base: "/customers",
    byId: (id: string | number) => `/customers/${id}`,
  },
  transfers: {
    base: "/transfers",
    byId: (id: string | number) => `/transfers/${id}`,
  },
  eventBridge: {
    base: "/event-bridge",
    byId: (id: string | number) => `/event-bridge/${id}`,
  },
  paymentWorkflow: {
    base: "/payment-workflows",
    byId: (id: string | number) => `/payment-workflows/${id}`,
  },
  polWebApi: {
    base: "/pol-web-api",
    byId: (id: string | number) => `/pol-web-api/${id}`,
  },
  scheduledTask: {
    base: "/scheduled-tasks",
    byId: (id: string | number) => `/scheduled-tasks/${id}`,
    run: (id: string | number) => `/scheduled-tasks/${id}/run`,
  },
} as const;
