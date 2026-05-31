export function cleanUrl(value: string | undefined, fallback: string) {
  return (value || fallback).replace(/\/$/, '');
}

export function getWordPressUrl() {
  return cleanUrl(process.env.NEXT_PUBLIC_WP_URL, 'https://iztools.ir');
}

export function getSocialUrl(origin?: string) {
  return cleanUrl(origin || process.env.NEXT_PUBLIC_SOCIAL_URL, 'http://localhost:3000');
}

export function normalizeNextPath(nextPath?: string | null) {
  if (!nextPath) return '/';

  try {
    if (nextPath.startsWith('http://') || nextPath.startsWith('https://')) {
      const url = new URL(nextPath);
      return `${url.pathname}${url.search}${url.hash}` || '/';
    }
  } catch {
    return '/';
  }

  return nextPath.startsWith('/') ? nextPath : `/${nextPath}`;
}

export function buildSsoLoginUrl(nextPath = '/', origin?: string) {
  const wpUrl = getWordPressUrl();
  const socialUrl = getSocialUrl(origin);
  const safeNext = normalizeNextPath(nextPath);
  const callback = `${socialUrl}/auth/callback?next=${encodeURIComponent(safeNext)}`;

  const url = new URL('/', wpUrl);
  url.searchParams.set('reza_social_sso', '1');
  url.searchParams.set('redirect_to', callback);
  return url.toString();
}
