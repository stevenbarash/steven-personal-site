import Negotiator from 'negotiator';
import { NextResponse, type NextRequest } from 'next/server';
import { markdownUrl, siteConfig } from '@/constants/site';
import { getAppByLegacyAppId } from '@/features/desktop/navigation';
import { getMarkdownPage } from '@/lib/markdown';

const publicRoutes: Partial<Record<string, string>> = {
  explorer: '/contact',
  projects: '/projects',
};

const markdownType = 'text/markdown; charset=utf-8';
const representations = ['text/html; charset=utf-8', markdownType];

function prefersMarkdown(accept: string | null) {
  // Wildcards alone must never opt browsers or generic HTTP clients into Markdown.
  if (!accept || !/(?:^|,)\s*text\/markdown\s*(?:;|,|$)/i.test(accept)) return false;
  return new Negotiator({ headers: { accept } }).mediaType(representations) === markdownType;
}

function legacyRedirect(request: NextRequest) {
  const legacyApp = request.nextUrl.searchParams.get('app');
  if (!legacyApp || !getAppByLegacyAppId(legacyApp)) return;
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

export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  if (pathname === '/') {
    const redirect = legacyRedirect(request);
    if (redirect) return redirect;
  }
  if (request.method !== 'GET' && request.method !== 'HEAD') return NextResponse.next();

  const direct = pathname.endsWith('.md');
  const path = direct ? (pathname === '/index.md' ? '/' : pathname.slice(0, -3)) : pathname;
  const render = getMarkdownPage(path);
  if (!render) return NextResponse.next();

  const response = direct || prefersMarkdown(request.headers.get('accept'))
    ? new NextResponse(request.method === 'HEAD' ? null : `${render(searchParams)}\n`, {
        headers: { 'Content-Type': markdownType, 'Cache-Control': 'no-store' },
      })
    : NextResponse.next();

  if (direct) {
    response.headers.set('Link', `<${siteConfig.canonicalOrigin}${path}>; rel="canonical"`);
  } else {
    response.headers.append('Vary', 'Accept');
    response.headers.append('Link', `<${markdownUrl(path)}>; rel="alternate"; type="text/markdown"`);
  }
  if (direct || path === '/desktop' || path === '/credits') {
    response.headers.set('X-Robots-Tag', 'noindex, follow');
  }
  return response;
}

export const config = {
  // Flight headers are stripped inside Proxy, so exclude client navigations at match time.
  matcher: [
    { source: '/', has: [{ type: 'query', key: 'app' }] },
    { source: '/', missing: [{ type: 'header', key: 'rsc' }] },
    { source: '/:page.md', missing: [{ type: 'header', key: 'rsc' }] },
    { source: '/:page(resume|projects|photos|contact|credits|desktop)', missing: [{ type: 'header', key: 'rsc' }] },
    { source: '/projects/:slug', missing: [{ type: 'header', key: 'rsc' }] },
  ],
};
