import assert from 'node:assert/strict';
import { rooms } from '../data/rooms.ts';
import { roomCopy } from '../lib/content.ts';

function originFrom(value, label) {
  let url;
  try { url = new URL(value); } catch { throw new Error(`${label} must be an absolute HTTP(S) origin`); }
  assert.ok(['http:', 'https:'].includes(url.protocol), `${label} must use HTTP(S)`);
  assert.ok(!url.username && !url.password, `${label} must not contain credentials`);
  assert.ok(url.pathname === '/' && !url.search && !url.hash, `${label} must contain only an origin, without a path, query or fragment`);
  return url.origin;
}

const baseOrigin = originFrom(process.env.CHECK_BASE_URL || 'http://127.0.0.1:3100', 'CHECK_BASE_URL');
const configuredOrigin = process.env.NEXT_PUBLIC_SITE_URL
  ? originFrom(process.env.NEXT_PUBLIC_SITE_URL, 'NEXT_PUBLIC_SITE_URL') : null;
let canonicalOrigin = configuredOrigin;
let passed = 0;
const failures = [];

async function request(path, options = {}) {
  return fetch(new URL(path, baseOrigin), {
    ...options,
    redirect: 'manual',
    signal: AbortSignal.timeout(10_000),
    headers: { 'User-Agent': 'HuongGiang-Website-Smoke/1.0', ...options.headers },
  });
}

async function check(label, run) {
  try {
    await run();
    passed += 1;
    console.log(`PASS ${label}`);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    failures.push({ label, message });
    console.error(`FAIL ${label}: ${message}`);
  }
}

function cleanMarkup(html) {
  return html.replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi, '')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style\s*>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '');
}

function tags(html, name) {
  return [...html.matchAll(new RegExp(`<${name}\\b([^>]*)>`, 'gi'))].map((match) => {
    const attributes = {};
    for (const attribute of match[1].matchAll(/([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) {
      attributes[attribute[1].toLowerCase()] = attribute[2] ?? attribute[3] ?? attribute[4] ?? '';
    }
    return attributes;
  });
}

function verifyCanonical(markup, path) {
  const canonicalLinks = tags(markup, 'link').filter((tag) => tag.rel === 'canonical');
  assert.equal(canonicalLinks.length, 1, `${path}: expected exactly one canonical link`);
  const canonical = new URL(canonicalLinks[0].href);
  assert.ok(['http:', 'https:'].includes(canonical.protocol), `${path}: canonical must use HTTP(S)`);
  assert.ok(!canonical.username && !canonical.password, `${path}: canonical must not contain credentials`);
  assert.equal(canonical.pathname, path, `${path}: canonical points to a different route`);
  assert.equal(canonical.search + canonical.hash, '', `${path}: canonical must not contain query or fragment`);
  canonicalOrigin ??= canonical.origin;
  assert.equal(canonical.origin, canonicalOrigin, `${path}: inconsistent canonical origin`);
  const route = path.replace(/^\/(vi|en)(?=\/|$)/, '');
  const alternatives = tags(markup, 'link').filter((tag) => tag.rel === 'alternate' && tag.hreflang);
  for (const [language, expectedLocale] of [['vi', 'vi'], ['en', 'en'], ['x-default', 'vi']]) {
    const alternative = alternatives.find((tag) => tag.hreflang === language);
    assert.ok(alternative, `${path}: missing ${language} alternate`);
    assert.equal(alternative.href, `${canonicalOrigin}/${expectedLocale}${route}`, `${path}: incorrect ${language} alternate`);
  }
}

async function verifyPage(path, locale, titleFragment, home = false) {
  const response = await request(path);
  assert.equal(response.status, 200, `${path}: expected HTTP 200, received ${response.status}`);
  assert.match(response.headers.get('content-type') || '', /text\/html/i, `${path}: expected HTML`);
  const markup = cleanMarkup(await response.text());
  assert.equal(tags(markup, 'html')[0]?.lang, locale, `${path}: incorrect document language`);
  assert.equal(tags(markup, 'main').length, 1, `${path}: expected one main landmark`);
  assert.equal(tags(markup, 'main')[0]?.id, 'main-content', `${path}: missing skip-link target`);
  assert.equal(tags(markup, 'h1').length, 1, `${path}: expected exactly one h1`);
  const title = /<title\b[^>]*>([\s\S]*?)<\/title\s*>/i.exec(markup)?.[1] || '';
  assert.ok(title.includes(titleFragment), `${path}: localized title does not contain ${titleFragment}`);
  verifyCanonical(markup, path);
  assert.equal(tags(markup, 'section').some((tag) => tag.id === 'm-home'), false, `${path}: legacy mobile content tree is still rendered`);
  if (home) {
    const confirmedEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'huonggiangcoffeeandhotel@gmail.com';
    assert.ok(markup.includes(confirmedEmail), `${path}: confirmed contact email is missing`);
    const prepareButton = tags(markup, 'button').find((tag) => tag['data-track'] === 'booking_prepare');
    assert.ok(prepareButton, `${path}: booking preparation action is missing`);
    assert.ok(Object.hasOwn(prepareButton, 'disabled'), `${path}: booking submit must be disabled until its local handler is ready`);
    assert.ok(/<noscript\b/i.test(markup), `${path}: missing no-JavaScript contact fallback`);
    assert.match(response.headers.get('content-security-policy') || '', /default-src\s+'self'/i, `${path}: missing basic content security policy`);
    assert.equal(response.headers.get('x-content-type-options'), 'nosniff', `${path}: missing nosniff header`);
    const robots = tags(markup, 'meta').find((tag) => tag.name === 'robots')?.content || '(not set)';
    console.log(`INFO ${path}: robots=${robots}; X-Robots-Tag=${response.headers.get('x-robots-tag') || '(not set)'}`);
  }
}

console.log(`Checking running website at ${baseOrigin}`);

// Establish the public canonical origin before checking the remaining routes.
await check('Vietnamese homepage, security headers and local-only planner fallback', () => verifyPage('/vi', 'vi', 'Nhà nghỉ', true));
await check('English homepage, security headers and local-only planner fallback', () => verifyPage('/en', 'en', 'Guesthouse', true));

for (const locale of ['vi', 'en']) {
  for (const room of rooms) {
    const title = locale === 'vi' ? `Phòng ${roomCopy[locale][room.id].name}` : `${roomCopy[locale][room.id].name} room`;
    await check(`${locale} room page: ${room.id}`, () => verifyPage(`/${locale}/rooms/${room.id}`, locale, title));
  }
  await check(`${locale} booking information`, () => verifyPage(`/${locale}/policies`, locale, locale === 'vi' ? 'Thông tin đặt phòng' : 'Booking information'));
  await check(`${locale} privacy information`, () => verifyPage(`/${locale}/privacy`, locale, locale === 'vi' ? 'Quyền riêng tư' : 'Privacy'));
}

await check('Health endpoint returns only public status', async () => {
  const response = await request('/api/health');
  assert.equal(response.status, 200, 'Health endpoint is unavailable');
  assert.deepEqual(await response.json(), { status: 'ok' }, 'Health endpoint must not expose runtime configuration');
  assert.match(response.headers.get('cache-control') || '', /no-store/i, 'Health endpoint must not cache its status');
});

await check('Branded share image is a 1200×630 PNG', async () => {
  const response = await request('/og');
  assert.equal(response.status, 200, 'Share image is unavailable');
  assert.match(response.headers.get('content-type') || '', /image\/png/i, 'Share image must be PNG');
  const bytes = Buffer.from(await response.arrayBuffer());
  assert.ok(bytes.length >= 24, 'Share image response is truncated');
  assert.deepEqual(bytes.subarray(0, 8), Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), 'Invalid PNG signature');
  assert.equal(bytes.toString('ascii', 12, 16), 'IHDR', 'Missing PNG dimensions');
  assert.equal(bytes.readUInt32BE(16), 1200, 'Share image width must be 1200');
  assert.equal(bytes.readUInt32BE(20), 630, 'Share image height must be 630');
});

await check('Local image optimizer decodes and serves a valid image', async () => {
  const query = new URLSearchParams({ url: '/images/rooms/2people_1.jpg', w: '384', q: '75' });
  const response = await request(`/_next/image?${query}`, { headers: { Accept: 'image/webp' } });
  assert.equal(response.status, 200, 'Local image optimization failed');
  const mime = (response.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
  const bytes = Buffer.from(await response.arrayBuffer());
  assert.ok(bytes.length >= 24, 'Optimized image response is empty or truncated');
  const signatures = {
    'image/png': () => bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])),
    'image/jpeg': () => bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255,
    'image/webp': () => bytes.toString('ascii', 0, 4) === 'RIFF' && bytes.toString('ascii', 8, 12) === 'WEBP',
    'image/avif': () => bytes.toString('ascii', 4, 8) === 'ftyp' && /avif|avis/.test(bytes.toString('ascii', 8, 32)),
  };
  assert.ok(Object.hasOwn(signatures, mime), `Unexpected optimized image MIME type: ${mime || '(missing)'}`);
  assert.ok(signatures[mime](), `Optimized image bytes do not match ${mime}`);
});

await check('Crawler control files remain accessible', async () => {
  const [robots, sitemap] = await Promise.all([request('/robots.txt'), request('/sitemap.xml')]);
  assert.equal(robots.status, 200, 'robots.txt is unavailable');
  assert.equal(sitemap.status, 200, 'sitemap.xml is unavailable');
  const robotsText = await robots.text();
  assert.match(robotsText, /User-Agent:\s*\*/i, 'robots.txt is missing the general crawler rule');
  const sitemapText = await sitemap.text();
  assert.match(sitemapText, /<urlset(?:\s|>)/i, 'sitemap.xml is not a sitemap URL set');
  const listed = [...sitemapText.matchAll(/<loc>/g)].length;
  console.log(`INFO crawler files: ${listed} sitemap URLs; ${robotsText.trim().split('\n').join(' | ')}`);
});

await check('Root redirect respects browser language and preserves query', async () => {
  const response = await request('/?smoke=1', { headers: { 'Accept-Language': 'en-US,en;q=0.9,vi;q=0.7' } });
  assert.ok([301, 302, 303, 307, 308].includes(response.status), 'Root did not redirect');
  const destination = new URL(response.headers.get('location'), baseOrigin);
  assert.equal(destination.origin, baseOrigin, 'Locale redirect must remain on the same origin');
  assert.equal(destination.pathname, '/en', 'Browser language was not respected');
  assert.equal(destination.searchParams.get('smoke'), '1', 'Locale redirect discarded query parameters');
});

await check('Saved Vietnamese preference overrides English browser language', async () => {
  const response = await request('/', { headers: { 'Accept-Language': 'en-US,en;q=0.9', Cookie: 'hg-locale=vi' } });
  assert.ok([301, 302, 303, 307, 308].includes(response.status), 'Root did not redirect');
  const destination = new URL(response.headers.get('location'), baseOrigin);
  assert.equal(destination.origin, baseOrigin, 'Saved-language redirect must remain on the same origin');
  assert.equal(destination.pathname, '/vi', 'Saved language did not override browser preference');
});

for (const path of ['/vi/not-real', '/not-real', '/vi/rooms/not-a-room', '/en/rooms/not-a-room']) {
  await check(`Unknown route returns 404: ${path}`, async () => {
    const response = await request(path);
    assert.equal(response.status, 404, `${path}: expected HTTP 404, received ${response.status}`);
    await response.arrayBuffer();
  });
}

console.log(`\n${passed} checks passed; ${failures.length} failed. Canonical origin: ${canonicalOrigin || '(unavailable)'}`);
if (failures.length) {
  console.error('Smoke check failed. Start the production server and fix the reported routes before release.');
  process.exitCode = 1;
}
