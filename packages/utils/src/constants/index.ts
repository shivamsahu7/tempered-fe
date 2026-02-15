// API Constants
// Support both Vite (import.meta.env) and Next.js (process.env)
export const API_BASE_URL =
    (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_URL) ||
    (typeof process !== 'undefined' && process.env?.NEXT_PUBLIC_API_URL) ||
    'http://127.0.0.1:3001/api/v1';

export const API_ENDPOINTS = {
    // Auth
    AUTH_LOGIN: '/auth/login',
    AUTH_REGISTER: '/auth/register',
    AUTH_LOGOUT: '/auth/logout',
    AUTH_REFRESH: '/auth/refresh',

    // Admin Auth
    ADMIN_AUTH_LOGIN: '/admin/auth/login',
    ADMIN_AUTH_LOGOUT: '/admin/auth/logout',
    ADMIN_AUTH_REFRESH: '/admin/auth/refresh',

    // Products
    PRODUCTS: '/products',
    PRODUCT_BY_ID: (id: string) => `/products/${id}`,
    PRODUCT_CATEGORIES: '/products/categories',

    // Orders
    ORDERS: '/orders',
    ORDER_BY_ID: (id: string) => `/orders/${id}`,

    // Cart
    CART: '/cart',
    CART_ADD: '/cart/add',
    CART_UPDATE: '/cart/update',
    CART_REMOVE: '/cart/remove',

    // Users
    USERS: '/users',
    USER_BY_ID: (id: string) => `/users/${id}`,
    USER_PROFILE: '/users/profile',
    USER_ADDRESSES: '/users/addresses',
} as const;

// App Constants
export const APP_NAME = 'Tempered';
export const ITEMS_PER_PAGE = 20;
export const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

// Storage Keys
export const STORAGE_KEYS = {
    AUTH_TOKEN: 'auth_token',
    REFRESH_TOKEN: 'refresh_token',
    USER: 'user',
    CART: 'cart',
    THEME: 'theme',
} as const;
