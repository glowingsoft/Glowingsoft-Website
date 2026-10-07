/**
 * Pre-render script for Glowingsoft Website
 *
 * Visits every static route with Puppeteer after `vite build`,
 * waits for React + SEO.tsx to finish, then writes a fully-rendered
 * index.html into dist/<route>/index.html so crawlers & social scrapers
 * receive correct <title>, <meta>, and OG tags without executing JS.
 *
 * Usage (automatically called by `npm run build`):
 *   node scripts/prerender.mjs
 *
 * Override Chrome path:
 *   CHROME_PATH="/path/to/chrome" node scripts/prerender.mjs
 */

import puppeteer from 'puppeteer-core';
import { createServer } from 'http';
import {
  copyFileSync,
  createReadStream,
  existsSync,
  mkdirSync,
  statSync,
  unlinkSync,
  writeFileSync,
} from 'fs';
import { dirname, extname, join } from 'path';
import { fileURLToPath } from 'url';

// ---------------------------------------------------------------------------
// Config
// ---------------------------------------------------------------------------
const __dirname = dirname(fileURLToPath(import.meta.url));
const DIST = join(__dirname, '..', 'dist');
const PORT = 4175;
const BASE = `http://localhost:${PORT}`;


const ROUTES = [
  '/',
  '/about-us',
  '/careers',
  '/terms',
  '/privacy-policy',
  '/contact-us',
  '/portfolio',
  '/products',
  '/products/glowingify',
  '/case-studies',
  '/case-studies/sombank-tplus-mobile-application',
  '/case-studies/taibah-ai',
  '/remote-team',
  '/staff-augmentation',
  '/services',
  '/website-development',
  '/mobile-app-development',
  '/ui-ux-design',
  '/social-media-marketing',
  '/seo-marketing',
  '/quality-assurance',
  '/consulting',
  '/data-science',
  '/machine-learning',
  '/artificial-intelligence',
  '/website-development/mern-stack',
  '/website-development/mean-stack',
  '/website-development/php/laravel',
  '/website-development/php/codeigniter',
  '/website-development/php/social-engine',
  '/mobile-app-development/android',
  '/mobile-app-development/ios',
  '/mobile-app-development/react-native',
  '/fintech-mobile-app-development',
  '/enterprise-software-development',
  '/mobile-platforms',
  '/product-interface-design',
  '/quality-assurance-reliability',
  '/digital-transformation-consulting',
  '/business-intelligence-dashboards',
  '/predictive-analytics-machine-learning',
  '/ai-business-automation',
  '/blog/global-talent-access',
  '/blog/speed-to-start',
  '/blog/risk-free-hiring',
  '/blog/in-house-vs-remote-team-cost-comparison',
  '/blog/fintech-compliance-remote-teams',
  '/blog/working-across-time-zones',
];

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript',
  '.mjs': 'application/javascript',
  '.css': 'text/css',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.json': 'application/json',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.map': 'application/json',
};

// ---------------------------------------------------------------------------
// Minimal static file server
// Always falls back to SHELL_PATH (the unmodified SPA index.html) so that
// routes which haven't been pre-rendered yet don't accidentally get served
// another route's pre-rendered HTML as their starting DOM.
// ---------------------------------------------------------------------------
const SHELL_PATH = join(DIST, '_shell.html');

function startServer() {
  return new Promise((resolve, reject) => {
    const server = createServer((req, res) => {
      const urlPath = req.url.split('?')[0];
      let filePath = join(DIST, urlPath);

      try {
        const st = existsSync(filePath) ? statSync(filePath) : null;
        if (!st || st.isDirectory()) filePath = SHELL_PATH;
      } catch {
        filePath = SHELL_PATH;
      }

      res.setHeader('Content-Type', MIME[extname(filePath)] ?? 'application/octet-stream');
      res.setHeader('Cache-Control', 'no-cache');

      const stream = createReadStream(filePath);
      stream.on('error', () => {
        res.writeHead(404);
        res.end('Not found');
      });
      stream.pipe(res);
    });

    server.listen(PORT, '127.0.0.1', () => {
      console.log(`  ✓ Static server  http://localhost:${PORT}`);
      resolve(server);
    });
    server.on('error', reject);
  });
}

// URLs into the captured HTML.
const BLOCKED_DOMAINS = [
  'googletagmanager.com',
  'google-analytics.com',
  'googleads.g.doubleclick.net',
  'doubleclick.net',
  'googlesyndication.com',
  'googleadservices.com',
  'facebook.net',
  'facebook.com/tr',
  'tawk.to',
  'clarity.ms',
  'hotjar.com',
  'intercom.io',
  'segment.io',
  'mixpanel.com',
  'google.com/recaptcha',
  'gstatic.com/recaptcha',
  'recaptcha.net',
];

// ---------------------------------------------------------------------------
// Post-process captured HTML to remove tracker contamination
// ---------------------------------------------------------------------------
function cleanHtml(html) {
  // 1. Remove Google Ads conversion pixel scripts injected at runtime.
  //    These carry encoded localhost:PORT URLs (wrong for production).
  let out = html.replace(
    /<script\b[^>]*\bsrc="https:\/\/googleads\.g\.doubleclick\.net\/[^"]*"[^>]*>\s*<\/script>/gi,
    '',
  );

  // 2. Remove any <script src="...localhost..."> that sneak through
  out = out.replace(
    /<script\b[^>]*\bsrc="[^"]*localhost[^"]*"[^>]*>[\s\S]*?<\/script>/gi,
    '',
  );

  // 3. Deduplicate identical <script src> tags (GTM may be added twice:
  //    once in the static HTML, once injected by the React analytics component).
  const seen = new Set();
  out = out.replace(
    /(<script\b[^>]*\bsrc="([^"]+)"[^>]*>\s*<\/script>)/gi,
    (match, _full, src) => {
      if (seen.has(src)) return '';
      seen.add(src);
      return match;
    },
  );

  return out;
}

// ---------------------------------------------------------------------------
// Per-route render & write
// ---------------------------------------------------------------------------
async function prerenderRoute(page, route) {
  const url = `${BASE}${route}`;

  // Heavier pages (e.g. /portfolio, which also renders the home page's full
  // image grid) can occasionally miss a 30s networkidle0 window under load —
  // 45s gives them headroom without slowing down the common case much.
  await page.goto(url, { waitUntil: 'networkidle0', timeout: 45_000 });
  await page
    .waitForFunction(
      () => {
        const robots = document.querySelector('meta[name="robots"]');
        return robots !== null;
      },
      { timeout: 10_000 },
    )
    .catch(() => {
      console.warn(`    ⚠ meta wait timed out for ${route} — capturing anyway`);
    });

  const rawHtml = await page.content();
  const html = cleanHtml(rawHtml);

  // Determine output path
  if (route === '/') {
    writeFileSync(join(DIST, 'index.html'), html, 'utf-8');
    console.log(`  ✓ ${route.padEnd(48)} → dist/index.html`);
  } else {
    const outDir = join(DIST, route.slice(1));
    mkdirSync(outDir, { recursive: true });
    const outFile = join(outDir, 'index.html');
    writeFileSync(outFile, html, 'utf-8');
    console.log(`  ✓ ${route.padEnd(48)} → dist${route}/index.html`);
  }
}

// ---------------------------------------------------------------------------
// 404 page — rendered from an unmatched path so it captures the real
// <NotFound> route output, then written to dist/404.html. Apache's
// `ErrorDocument 404 /404.html` (see public/.htaccess) serves this file
// with a genuine HTTP 404 status for any URL that isn't a real file/dir.
// ---------------------------------------------------------------------------
async function prerender404(page) {
  const url = `${BASE}/__unmatched-route-for-404-capture__`;

  await page.goto(url, { waitUntil: 'networkidle0', timeout: 30_000 });
  await page
    .waitForFunction(
      () => document.querySelector('meta[name="robots"]') !== null,
      { timeout: 10_000 },
    )
    .catch(() => {
      console.warn('    ⚠ meta wait timed out for 404 page — capturing anyway');
    });

  const html = cleanHtml(await page.content());
  writeFileSync(join(DIST, '404.html'), html, 'utf-8');
  console.log(`  ✓ 404 page${' '.repeat(41)} → dist/404.html`);
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
async function main() {
  console.log('\n🚀  Pre-rendering ' + ROUTES.length + ' routes…\n');
  const t0 = Date.now();

  copyFileSync(join(DIST, 'index.html'), SHELL_PATH);

  const server = await startServer();

  let executablePath = process.env.CHROME_PATH;

  if (!executablePath) {
    const CHROME_PATHS = [
      // Windows
      'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
      'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
      // macOS
      '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      // Linux CI
      '/usr/bin/google-chrome',
      '/usr/bin/chromium-browser',
      '/usr/bin/chromium',
    ];

    for (const p of CHROME_PATHS) {
      try {
        statSync(p);
        executablePath = p;
        break;
      } catch { /* not found, try next */}
    }
  }

  if (!executablePath) {
    throw new Error(
      'No Chrome/Chromium found. Install Google Chrome or set the CHROME_PATH environment variable.',
    );
  }

  const browser = await puppeteer.launch({
    executablePath,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
  });

  const failures = [];

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 900 });

    // Silence page console noise
    page.on('console', () => {});

    // Block third-party analytics/ads once — prevents them injecting
    // localhost-URL script tags into the captured HTML
    await page.setRequestInterception(true);
    page.on('request', (req) => {
      if (BLOCKED_DOMAINS.some((d) => req.url().includes(d))) {
        req.abort();
      } else {
        req.continue();
      }
    });

    for (const route of ROUTES) {
      try {
        await prerenderRoute(page, route);
      } catch (err) {
        console.warn(`    ⚠ ${route}  →  ${err.message}  — retrying once…`);
        try {
          await prerenderRoute(page, route);
        } catch (retryErr) {
          console.error(`  ✗ ${route}  →  ${retryErr.message}`);
          failures.push(route);
        }
      }
    }

    try {
      await prerender404(page);
    } catch (err) {
      console.error(`  ✗ 404 page  →  ${err.message}`);
      failures.push('/404.html');
    }
  } finally {
    await browser.close();
    server.close();
    // Clean up the temporary shell file
    try { unlinkSync(SHELL_PATH); } catch { /* ignore */ }
  }

  const elapsed = ((Date.now() - t0) / 1000).toFixed(1);

  if (failures.length) {
    console.error(`\n⚠  ${failures.length} route(s) failed: ${failures.join(', ')}`);
  }

  const ok = ROUTES.length - failures.length;
  console.log(`\n✅  Pre-rendered ${ok}/${ROUTES.length} routes in ${elapsed}s\n`);

  if (failures.length) process.exit(1);
}

main().catch((err) => {
  console.error('\n❌  Pre-render failed:', err.message);
  process.exit(1);
});
