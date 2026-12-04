import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import ts from 'typescript';

const require = createRequire(import.meta.url);
const { NextRequest } = require('next/server');
const { unstable_doesMiddlewareMatch } = require('next/experimental/testing/server');

// Evaluate the production source with its real dependencies, without changing
// app aliases or adding a test-only branch to runtime code.
function loadSource(file, dependencies = {}) {
  const source = readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
  const code = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX },
  }).outputText;
  const compiledModule = { exports: {} };
  new Function('require', 'module', 'exports', code)(
    (id) => dependencies[id] ?? require(id), compiledModule, compiledModule.exports,
  );
  return compiledModule.exports;
}

function withEnvironment(values, run) {
  const names = ['NODE_ENV', 'VERCEL_ENV', 'NEXT_PUBLIC_SITE_URL', 'SITE_INDEXABLE'];
  const previous = Object.fromEntries(names.map((name) => [name, process.env[name]]));
  for (const name of names) {
    if (values[name] === undefined) delete process.env[name];
    else process.env[name] = values[name];
  }
  const restore = () => {
    for (const name of names) {
      if (previous[name] === undefined) delete process.env[name];
      else process.env[name] = previous[name];
    }
  };
  try {
    const result = run();
    if (result instanceof Promise) return result.finally(restore);
    restore();
    return result;
  } catch (error) {
    restore();
    throw error;
  }
}

const i18n = loadSource('lib/i18n/config.ts');
const { proxy, config } = loadSource('proxy.ts', { '@/lib/i18n/config': i18n });
const route = (path, headers = {}) => proxy(new NextRequest(`https://example.com${path}`, { headers }));

test('language negotiation honors saved choice, weights, exclusions and query strings', () => {
  assert.equal(route('/', { 'accept-language': 'fr;q=1,en-US;q=0.9,vi;q=0.1' }).headers.get('location'), 'https://example.com/en');
  assert.equal(route('/?ref=maps', { cookie: 'hg-locale=vi', 'accept-language': 'en' }).headers.get('location'), 'https://example.com/vi?ref=maps');
  assert.equal(route('/', { 'accept-language': 'en;q=0,vi;q=0.8' }).headers.get('location'), 'https://example.com/vi');
  assert.equal(route('/', { cookie: 'hg-locale=invalid', 'accept-language': 'de' }).headers.get('location'), 'https://example.com/vi');
  assert.equal(route('/rooms/standard-double', { 'accept-language': 'en' }).headers.get('location'), 'https://example.com/en/rooms/standard-double');
  assert.match(route('/').headers.get('cache-control'), /no-store/);
  assert.match(route('/').headers.get('vary'), /Cookie/);
});

test('unknown paths keep their 404 and prefetch cannot change the language preference', () => {
  for (const path of ['/missing', '/vi/missing', '/fr', '/api/health']) {
    assert.equal(route(path).headers.get('location'), null, path);
  }
  const cookie = route('/en').cookies.get('hg-locale');
  assert.equal(cookie.value, 'en');
  assert.equal(cookie.httpOnly, true);
  assert.equal(cookie.secure, true);
  assert.equal(route('/en', { 'next-router-prefetch': '1' }).cookies.get('hg-locale'), undefined);
  assert.equal(route('/en', { purpose: 'prefetch' }).cookies.get('hg-locale'), undefined);
  assert.equal(route('/en', { cookie: 'hg-locale=en' }).cookies.get('hg-locale'), undefined);
});

test('locale proxy excludes APIs and metadata assets', () => {
  for (const url of ['/api/health', '/og', '/images/rooms/a.jpg', '/icon.svg', '/robots.txt', '/sitemap.xml', '/_next/static/main.js']) {
    assert.equal(unstable_doesMiddlewareMatch({ config, nextConfig: {}, url }), false, url);
  }
  for (const url of ['/', '/vi', '/en/rooms/standard-double', '/privacy']) {
    assert.equal(unstable_doesMiddlewareMatch({ config, nextConfig: {}, url }), true, url);
  }
});

function metadataRoutes() {
  const dependencies = {
    '@/data/site': loadSource('data/site.ts'),
    '@/data/rooms': loadSource('data/rooms.ts'),
    '@/lib/i18n/config': i18n,
  };
  return {
    sitemap: loadSource('app/sitemap.ts', dependencies).default,
    robots: loadSource('app/robots.ts', dependencies).default,
  };
}

test('only configured production publishes the bilingual sitemap and crawler access', () => {
  withEnvironment({ NODE_ENV: 'production', VERCEL_ENV: 'production' }, () => {
    const { sitemap, robots } = metadataRoutes();
    const pages = sitemap();
    const expectedPaths = ['/vi', '/en', '/vi/rooms/standard-double', '/en/rooms/standard-double', '/vi/rooms/deluxe-twin', '/en/rooms/deluxe-twin', '/vi/rooms/family-suite', '/en/rooms/family-suite', '/vi/policies', '/en/policies', '/vi/privacy', '/en/privacy'];
    assert.deepEqual(pages.map((page) => new URL(page.url).pathname).sort(), expectedPaths.sort());
    for (const page of pages) {
      assert.equal(new URL(page.url).origin, 'https://huong-giang-cafe-motel.vercel.app');
      assert.ok(page.alternates.languages.vi);
      assert.ok(page.alternates.languages.en);
      assert.equal(page.alternates.languages['x-default'], page.alternates.languages.vi);
    }
    assert.equal(robots().rules.allow, '/');
    assert.equal(robots().rules.disallow, '/api/');
  });
  for (const environment of [
    { NODE_ENV: 'development' },
    { NODE_ENV: 'production' },
    { NODE_ENV: 'production', VERCEL_ENV: 'preview', NEXT_PUBLIC_SITE_URL: 'https://example.com' },
    { NODE_ENV: 'production', VERCEL_ENV: 'production', SITE_INDEXABLE: 'false' },
  ]) {
    withEnvironment(environment, () => {
      const { sitemap, robots } = metadataRoutes();
      assert.deepEqual(sitemap(), []);
      assert.equal(robots().rules.disallow, '/');
      assert.equal(robots().sitemap, undefined);
    });
  }
});

test('production outside Vercel uses the configured canonical origin', () => {
  withEnvironment({ NODE_ENV: 'production', NEXT_PUBLIC_SITE_URL: 'https://stay.example.com/' }, () => {
    const { sitemap, robots } = metadataRoutes();
    assert.equal(sitemap()[0].url, 'https://stay.example.com/vi');
    assert.equal(robots().sitemap, 'https://stay.example.com/sitemap.xml');
  });
});

test('CSP keeps required page functionality and production omits development eval', async () => {
  await withEnvironment({ NODE_ENV: 'production', VERCEL_ENV: 'production' }, async () => {
    const { default: nextConfig } = await import('../next.config.mjs?test=production');
    const headers = (await nextConfig.headers())[0].headers;
    const csp = headers.find((header) => header.key === 'Content-Security-Policy').value;
    assert.ok(!csp.includes('unsafe-eval'));
    assert.match(csp, /script-src 'self' 'unsafe-inline'/);
    assert.match(csp, /frame-src https:\/\/www\.google\.com/);
    assert.match(csp, /object-src 'none'/);
    assert.match(csp, /frame-ancestors 'none'/);
    assert.equal(headers.find((header) => header.key === 'X-Content-Type-Options').value, 'nosniff');
    assert.equal(headers.some((header) => header.key === 'X-Robots-Tag'), false);
  });
  await withEnvironment({ NODE_ENV: 'production', VERCEL_ENV: 'preview' }, async () => {
    const { default: nextConfig } = await import('../next.config.mjs?test=preview');
    assert.match((await nextConfig.headers())[0].headers.find((header) => header.key === 'X-Robots-Tag').value, /noindex/);
  });
});

test('public health response contains no environment or guest data and is not cached', async () => {
  const { GET } = loadSource('app/api/health/route.ts');
  const response = GET();
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { status: 'ok' });
  assert.match(response.headers.get('cache-control'), /no-store/);
});

test('branded share image renders a real PNG at the declared social dimensions', async () => {
  const { GET, dynamic } = loadSource('app/og/route.tsx');
  assert.equal(dynamic, 'force-static');
  const response = GET();
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /image\/png/);
  const png = Buffer.from(await response.arrayBuffer());
  assert.deepEqual([...png.subarray(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10]);
  assert.equal(png.readUInt32BE(16), 1200);
  assert.equal(png.readUInt32BE(20), 630);
});
