export const API_ENDPOINTS = {
  DASHBOARD: {
    PURCHASE: {
      ORDER: {
        SUMMARY: '/api/v1/dashboard/purchase/order/summary',
      }
    }
  },
  INVENTORY: {
    INDEX: '/api/v1/inventories',
  },
  LOGIN: '/api/v1/auth/login',
  LOGOUT: '/api/v1/auth/logout',
  MASTER: {
    COA: {
      INDEX: '/api/v1/master/chart-of-accounts',
    },
    CONTACT: {
      INDEX: '/api/v1/master/contacts',
      STORE: '/api/v1/master/contacts',
      SHOW: (id: string | number) => `/api/v1/master/contacts/${id}`,
      UPDATE: (id: string | number) => `/api/v1/master/contacts/${id}`,
      DELETE: (id: string | number) => `/api/v1/master/contacts/${id}`,
    },
    COUNTRY: {
      INDEX: '/api/v1/master/countries',
    },
    DISTRICT: {
      INDEX_BY_REGENCY: (
        countryCode: string,
        provinceCode: string,
        regencyCode: string
      ) => `/api/v1/master/countries/${countryCode}/provinces/${provinceCode}/regencies/${regencyCode}/districts`,
    },
    ITEM: {
      INDEX: '/api/v1/master/items',
      STORE: '/api/v1/master/items',
      SHOW: (id: string | number) => `/api/v1/master/items/${id}`,
      UPDATE: (id: string | number) => `/api/v1/master/items/${id}`,
      DELETE: (id: string | number) => `/api/v1/master/items/${id}`,
    },
    PROVINCE: {
      INDEX_BY_COUNTRY: (countryCode: string) => `/api/v1/master/countries/${countryCode}/provinces`,
    },
    REGENCY: {
      INDEX_BY_PROVINCE: (
        countryCode: string,
        provinceCode: string
      ) => `/api/v1/master/countries/${countryCode}/provinces/${provinceCode}/regencies`,
    },
    SUPPLIER: {
      INDEX: '/api/v1/master/suppliers',
    },
    VILLAGE: {
      INDEX_BY_DISTRICT: (
        countryCode: string,
        provinceCode: string,
        regencyCode: string,
        districtCode: string
      ) => `/api/v1/master/countries/${countryCode}/provinces/${provinceCode}/regencies/${regencyCode}/districts/${districtCode}/villages`,
    },
  },
  PURCHASE: {
    ORDER: {
      INDEX: '/api/v1/purchase/orders',
      STORE: '/api/v1/purchase/orders',
      SHOW: (id: string | number) => `/api/v1/purchase/orders/${id}`,
      UPDATE: (id: string | number) => `/api/v1/purchase/orders/${id}`,
      DELETE: (id: string | number) => `/api/v1/purchase/orders/${id}`,
      ITEM: {
        STORE: (purchaseOrderId: string | number) => `/api/v1/purchase/orders/${purchaseOrderId}/items`
      }
    },
    PAYMENT: {
      STORE: `/api/v1/purchase/payments`
    },
    RECEIVE: {
      STORE: `/api/v1/purchase/receives`
    }
  },
  REFRESH_TOKEN: '/api/v1/auth/refresh',
  WORK_ORDER: {
    INDEX: '/api/v1/work-orders',
  }
};