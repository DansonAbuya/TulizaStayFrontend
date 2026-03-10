import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Ensure the application default is the home/landing page.
 * If the request is for /login with no referrer (e.g. app opened at /login, or direct URL),
 * redirect to / so the landing page is shown first. Allow /login when the user came from
 * the app (e.g. clicked "Login" from home) or when there are query params (e.g. onboarding).
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (pathname !== '/login') return NextResponse.next();

  const referrer = request.headers.get('referer') || request.headers.get('referrer') || '';
  const hasQuery = search && search.length > 1;
  const hasReferrer = referrer.length > 0;

  // Allow /login when user came from somewhere (e.g. clicked Login from home) or has query params
  if (hasReferrer || hasQuery) return NextResponse.next();

  return NextResponse.redirect(new URL('/', request.url));
}

export const config = {
  matcher: ['/login'],
};
