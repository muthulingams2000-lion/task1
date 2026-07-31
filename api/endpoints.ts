/**
 * All Petstore API endpoint paths in one place.
 * requestHelper/petStoreAPI build full URLs from ENV.API_BASE_URL + these paths,
 * so a versioned-path change (e.g. /v2 -> /v3) only touches env config.
 */
export const Endpoints = {
  pet: {
    byId: (petId: number | string) => `/pet/${petId}`,
    byStatus: '/pet/findByStatus',
    create: '/pet',
    update: '/pet',
    uploadImage: (petId: number | string) => `/pet/${petId}/uploadImage`,
  },
  store: {
    inventory: '/store/inventory',
    order: '/store/order',
    orderById: (orderId: number | string) => `/store/order/${orderId}`,
  },
  user: {
    create: '/user',
    createWithList: '/user/createWithList',
    login: '/user/login',
    logout: '/user/logout',
    byUsername: (username: string) => `/user/${username}`,
  },
};
