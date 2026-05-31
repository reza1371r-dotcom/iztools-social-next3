import { NextRequest, NextResponse } from 'next/server';
import { API_BASE, AUTH_COOKIE } from './config';

export async function proxyGet(request: NextRequest, path: string) {
  const url = new URL(`${API_BASE}${path}`);
  request.nextUrl.searchParams.forEach((value, key) => url.searchParams.set(key, value));
  const token = request.cookies.get(AUTH_COOKIE)?.value;
  const headers: Record<string, string> = { Accept: 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(url, { headers, cache: 'no-store' });
  const text = await res.text();
  return new NextResponse(text, {
    status: res.status,
    headers: { 'Content-Type': res.headers.get('Content-Type') || 'application/json' }
  });
}

export async function proxyPost(request: NextRequest, path: string) {
  const token = request.cookies.get(AUTH_COOKIE)?.value;
  const body = await request.text();
  const headers: Record<string, string> = {
    Accept: 'application/json',
    'Content-Type': request.headers.get('Content-Type') || 'application/json'
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, {
    method: 'POST',
    headers,
    body,
    cache: 'no-store'
  });
  const text = await res.text();
  return new NextResponse(text, {
    status: res.status,
    headers: { 'Content-Type': res.headers.get('Content-Type') || 'application/json' }
  });
}
