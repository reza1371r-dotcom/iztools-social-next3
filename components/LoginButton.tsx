'use client';

function safeBaseUrl(value?: string) {
  const fallback = 'https://iztools.ir';
  try {
    const raw = (value || fallback).trim().replace(/\/$/, '');
    const url = new URL(raw);

    // During local development users sometimes accidentally put localhost as WP_URL.
    // The WordPress/backend URL must be the real site, not the Next.js app.
    if (url.hostname === 'localhost' || url.hostname === '127.0.0.1') {
      return fallback;
    }

    return `${url.protocol}//${url.host}`;
  } catch {
    return fallback;
  }
}

function buildDirectLoginUrl(nextPath = '/') {
  const wpUrl = safeBaseUrl(process.env.NEXT_PUBLIC_WP_URL);
  const origin = typeof window !== 'undefined'
    ? window.location.origin
    : (process.env.NEXT_PUBLIC_SOCIAL_URL || 'http://localhost:3000').replace(/\/$/, '');

  const callback = `${origin}/auth/callback?next=${encodeURIComponent(nextPath || '/')}`;
  const url = new URL('/', wpUrl);
  url.searchParams.set('reza_social_sso', '1');
  url.searchParams.set('redirect_to', callback);
  return url.toString();
}

export function LoginButton({ className = 'btn btn-primary', children = 'ورود / ثبت‌نام', next = '/' }: { className?: string; children?: React.ReactNode; next?: string }) {
  function handleClick(event: React.MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    const loginUrl = buildDirectLoginUrl(next);
    window.location.assign(loginUrl);
  }

  return (
    <a className={className} href={buildDirectLoginUrl(next)} onClick={handleClick} rel="nofollow">
      {children}
    </a>
  );
}
