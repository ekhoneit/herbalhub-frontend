import { NextResponse } from 'next/server';
import { productSlugRedirects, categoryRedirects, subCategoryRedirects } from '@/config/redirects';

const lower = (map) => Object.fromEntries(Object.entries(map).map(([k, v]) => [k.toLowerCase(), v]));
const SLUGS = lower(productSlugRedirects);
const CATEGORIES = lower(categoryRedirects);
const SUB_CATEGORIES = lower(subCategoryRedirects);

export function proxy(request) {
  const url = request.nextUrl.clone();
  let changed = false;

  // /product/<slug>
  const match = url.pathname.match(/^\/product\/([^/]+)\/?$/);
  if (match) {
    const slug = decodeURIComponent(match[1]).toLowerCase();
    if (SLUGS[slug]) {
      url.pathname = `/product/${SLUGS[slug]}`;
      changed = true;
    }
  }

  // /product?category=...&subCategory=...
  if (url.pathname === '/product') {
    for (const [param, map] of [['category', CATEGORIES], ['subCategory', SUB_CATEGORIES]]) {
      const value = url.searchParams.get(param);
      if (value && map[value.toLowerCase()]) {
        url.searchParams.set(param, map[value.toLowerCase()]);
        changed = true;
      }
    }
  }

  return changed ? NextResponse.redirect(url, 301) : NextResponse.next();
}

export const config = {
  matcher: ['/product', '/product/:path*'],
};
