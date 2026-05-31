import { NextRequest, NextResponse } from 'next/server';
import { API_BASE, AUTH_COOKIE } from '@/lib/config';

function pickToken(params: URLSearchParams) {
  return (
    params.get('token') ||
    params.get('sso_token') ||
    params.get('reza_token') ||
    params.get('reza_social_token') ||
    params.get('reza_sso_token') ||
    params.get('code') ||
    ''
  );
}

export async function GET(request: NextRequest) {
  const token = pickToken(request.nextUrl.searchParams);
  const next = request.nextUrl.searchParams.get('next') || '/';

  if (!token) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  try {
    const res = await fetch(`${API_BASE}/auth/exchange`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ token })
    });

    if (!res.ok) throw new Error('exchange failed');
    const data = await res.json();
    const accessToken = data.access_token || data.token || data.jwt;

    if (!accessToken) throw new Error('token missing');

    const response = NextResponse.redirect(new URL(next, request.url));
    response.cookies.set(AUTH_COOKIE, accessToken, {
      httpOnly: true,
      sameSite: 'lax',
      secure: request.nextUrl.protocol === 'https:',
      path: '/',
      maxAge: Number(data.expires_in || 60 * 60 * 24 * 7)
    });
    return response;
  } catch {
    return NextResponse.redirect(new URL('/?auth_error=1', request.url));
  }
}
