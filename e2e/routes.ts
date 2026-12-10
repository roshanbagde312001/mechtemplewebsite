// The public routes under test come from the generated sitemap, so every indexable page is covered automatically.
import fs from 'node:fs';

export const ORIGIN = 'https://www.primptech.com';

const sitemap = fs.readFileSync('dist/sitemap.xml', 'utf8');
export const ROUTES = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(ORIGIN, '') || '/');

/** A representative page of each template, for the slower checks (accessibility, mobile layout). */
export const SAMPLE = ['/', '/services', '/services/website-development', '/solutions', '/industries', '/work', '/process', '/about', '/careers', '/contact', '/resources', '/resources/ai-automation-for-small-businesses', '/privacy'];

/** Console output that means a real defect: hydration mismatches and uncaught React errors. */
export const FATAL_CONSOLE = /hydrat|did not match|Minified React error|error #4(18|19|22|23|25)|Uncaught/i;
