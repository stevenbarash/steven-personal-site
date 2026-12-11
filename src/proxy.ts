import { NextResponse, type NextRequest } from 'next/server';
import { getAppByLegacyAppId } from '@/features/desktop/navigation';

const publicRoutes: Partial<Record<string, string>> = {
  explorer: '/contact',
  projects: '/projects',
};

export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname !== '/') {
    return NextResponse.next();
  }

  const legacyApp = request.nextUrl.searchParams.get('app');
  if (!legacyApp || !getAppByLegacyAppId(legacyApp)) return NextResponse.next();
  const pathname = publicRoutes[legacyApp];

  const destination = request.nextUrl.clone();
  if (pathname) {
    destination.pathname = pathname;
    destination.searchParams.delete('app');
  } else {
    destination.pathname = '/desktop';
  }
  return NextResponse.redirect(destination, 307);
}

export const config = {
  matcher: '/',
};
