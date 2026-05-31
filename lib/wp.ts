import { cookies } from 'next/headers';
import { API_BASE, AUTH_COOKIE } from './config';
import { buildSsoLoginUrl } from './login-url';

export async function getServerToken(): Promise<string | undefined> {
  const cookieStore = await cookies();
  return cookieStore.get(AUTH_COOKIE)?.value;
}

export async function wpFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = await getServerToken();
  const headers = new Headers(init.headers || {});
  headers.set('Accept', 'application/json');
  if (token) headers.set('Authorization', `Bearer ${token}`);

  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  const res = await fetch(`${API_BASE}${cleanPath}`, {
    ...init,
    headers,
    next: { revalidate: 20 }
  });

  if (!res.ok) {
    throw new Error(`WordPress API error ${res.status}: ${cleanPath}`);
  }

  return res.json() as Promise<T>;
}

export function buildLoginUrl(nextPath = '/', origin?: string) {
  return buildSsoLoginUrl(nextPath, origin);
}
