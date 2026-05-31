export const WP_URL = (process.env.NEXT_PUBLIC_WP_URL || 'https://iztools.ir').replace(/\/$/, '');
export const SOCIAL_URL = (process.env.NEXT_PUBLIC_SOCIAL_URL || 'https://social.iztools.ir').replace(/\/$/, '');
export const API_BASE = `${WP_URL}/wp-json/reza-interactive/v1/next`;
export const AUTH_COOKIE = 'iztools_social_token';
