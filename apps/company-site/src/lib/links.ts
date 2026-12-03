import { site } from '../config/site';

/**
 * Build an absolute URL on the product site.
 *
 * This is the only place that should concatenate `site.productUrl` with a
 * path. Pass paths as they appear on the product site, with or without a
 * leading slash, e.g. `productLink('/events')`.
 */
export function productLink(path = ''): string {
  if (!path) return site.productUrl;
  const suffix = path.startsWith('/') ? path : `/${path}`;
  return `${site.productUrl}${suffix}`;
}
