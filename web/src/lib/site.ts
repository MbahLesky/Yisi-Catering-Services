// The website's public address. Search engines and link previews need full
// URLs (https://...), not paths. On Vercel this is filled in automatically;
// set SITE_URL if you later move to your own domain (e.g. https://yisicatering.com).
const host = process.env.SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);
export const SITE_URL = host || 'http://localhost:3000';
