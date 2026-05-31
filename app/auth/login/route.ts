import { NextRequest, NextResponse } from 'next/server';

function safeWpUrl() {
  const fallback = 'https://iztools.ir';
  try {
    const raw = (process.env.NEXT_PUBLIC_WP_URL || fallback).replace(/\/$/, '');
    const url = new URL(raw);
    if (url.hostname === 'localhost' || url.hostname === '127.0.0.1') return fallback;
    return `${url.protocol}//${url.host}`;
  } catch {
    return fallback;
  }
}

export async function GET(request: NextRequest) {
  const next = request.nextUrl.searchParams.get('next') || '/';
  const callback = `${request.nextUrl.origin}/auth/callback?next=${encodeURIComponent(next)}`;
  const url = new URL('/', safeWpUrl());
  url.searchParams.set('reza_social_sso', '1');
  url.searchParams.set('redirect_to', callback);
  return NextResponse.redirect(url, { status: 302 });
}
