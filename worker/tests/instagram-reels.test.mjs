// Verification tests for Instagram Reels URL validation, canonicalization, initial seeds,
// Cloudflare Worker R2 upload support under `reels/images`, and Firestore security rules.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'esbuild';

const here = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(here, '../..');

// Bundle lib/instagram-reels.ts into ESM in tmpdir for pure Node verification
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'kps-reels-test-'));
const reelsBundle = path.join(tmpDir, 'instagram-reels.mjs');
await build({
  entryPoints: [path.join(rootDir, 'lib/instagram-reels.ts')],
  bundle: true,
  format: 'esm',
  platform: 'neutral',
  target: 'es2022',
  outfile: reelsBundle,
  logLevel: 'silent',
});
const {
  parseInstagramReelUrl,
  INITIAL_INSTAGRAM_REEL_URLS,
  INITIAL_INSTAGRAM_REELS,
  validateReelCustomThumbnailFile,
  WEBP_ONLY_THUMBNAIL_ERROR,
} = await import(pathToFileURL(reelsBundle).href);

// Bundle Worker to verify `reels/images` R2 upload & auth enforcement
const workerBundle = path.join(tmpDir, 'worker.mjs');
await build({
  entryPoints: [path.join(here, '../src/index.ts')],
  bundle: true,
  format: 'esm',
  platform: 'neutral',
  target: 'es2022',
  outfile: workerBundle,
  logLevel: 'silent',
});
const worker = (await import(pathToFileURL(workerBundle).href)).default;

const PROJECT = 'test-project';
const b64url = (input) => Buffer.from(input).toString('base64url');
const signingKey = await crypto.subtle.generateKey(
  { name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' },
  true,
  ['sign', 'verify']
);
const publicJwk = {
  ...(await crypto.subtle.exportKey('jwk', signingKey.publicKey)),
  kid: 'reels-kid',
  alg: 'RS256',
  use: 'sig',
};

async function mintToken(uid) {
  const now = Math.floor(Date.now() / 1000);
  const header = b64url(JSON.stringify({ alg: 'RS256', kid: 'reels-kid', typ: 'JWT' }));
  const payload = b64url(
    JSON.stringify({
      iss: `https://securetoken.google.com/${PROJECT}`,
      aud: PROJECT,
      sub: uid,
      user_id: uid,
      iat: now - 5,
      auth_time: now - 5,
      exp: now + 3600,
      email: `${uid}@kps.test`,
      firebase: { identities: {}, sign_in_provider: 'password' },
    })
  );
  const sig = Buffer.from(
    await crypto.subtle.sign('RSASSA-PKCS1-v1_5', signingKey.privateKey, new TextEncoder().encode(`${header}.${payload}`))
  ).toString('base64url');
  return `${header}.${payload}.${sig}`;
}

globalThis.fetch = async (url) => {
  const u = String(url);
  if (u.startsWith('https://www.googleapis.com/service_accounts/v1/jwk/securetoken')) {
    return new Response(JSON.stringify({ keys: [publicJwk] }), {
      status: 200,
      headers: { 'cache-control': 'max-age=3600' },
    });
  }
  if (u.includes('/documents/admins/admin-uid')) {
    return new Response(
      JSON.stringify({
        name: 'projects/p/databases/(default)/documents/admins/admin-uid',
        fields: { role: { stringValue: 'admin' }, isActive: { booleanValue: true } },
      }),
      { status: 200 }
    );
  }
  if (u.includes('/documents/admins/')) return new Response('{}', { status: 404 });
  throw new Error(`unexpected fetch ${u}`);
};

const objects = new Map();
const bucket = {
  async put(key, body, options = {}) {
    const bytes = body instanceof ArrayBuffer ? new Uint8Array(body) : new Uint8Array(await new Response(body).arrayBuffer());
    objects.set(key, { bytes, httpMetadata: options.httpMetadata || {}, customMetadata: options.customMetadata || {} });
  },
  async get(key) {
    const o = objects.get(key);
    return o ? { body: new Response(o.bytes).body, size: o.bytes.length, httpEtag: '"etag"', httpMetadata: o.httpMetadata, writeHttpMetadata() {} } : null;
  },
  async head(key) {
    const o = objects.get(key);
    return o ? { size: o.bytes.length, httpEtag: '"etag"', httpMetadata: o.httpMetadata, writeHttpMetadata() {} } : null;
  },
  async delete(key) {
    objects.delete(key);
  },
};

test('validates all 5 initial Reel URLs cleanly without duplicates', () => {
  const expectedCodes = ['DaaUidCBPpn', 'DaiCMD8RwMs', 'DgKdOr0RHhY', 'DeHRfQFBpE6', 'De_9D0Dx0Tq'];
  assert.equal(INITIAL_INSTAGRAM_REEL_URLS.length, 5);
  assert.equal(INITIAL_INSTAGRAM_REELS.length, 5);

  const seen = new Set();
  INITIAL_INSTAGRAM_REELS.forEach((seed, idx) => {
    assert.equal(seed.shortcode, expectedCodes[idx]);
    assert.equal(seed.instagramUrl, `https://www.instagram.com/reel/${expectedCodes[idx]}/`);
    assert.equal(seed.isActive, true);
    assert.equal(seed.displayOrder, idx + 1);
    assert.equal(seen.has(seed.shortcode), false);
    seen.add(seed.shortcode);
  });
});

test('strips tracking query parameters and normalizes valid Instagram Reel URLs', () => {
  const withTracking = parseInstagramReelUrl(
    'https://www.instagram.com/reel/DaaUidCBPpn/?igsh=MzRlODBiNWFlZA==&utm_source=ig_web_copy_link#top'
  );
  assert.equal(withTracking.valid, true);
  assert.equal(withTracking.shortcode, 'DaaUidCBPpn');
  assert.equal(withTracking.canonicalUrl, 'https://www.instagram.com/reel/DaaUidCBPpn/');

  const mobileReels = parseInstagramReelUrl('https://m.instagram.com/reels/De_9D0Dx0Tq');
  assert.equal(mobileReels.valid, true);
  assert.equal(mobileReels.shortcode, 'De_9D0Dx0Tq');
  assert.equal(mobileReels.canonicalUrl, 'https://www.instagram.com/reel/De_9D0Dx0Tq/');

  const userScoped = parseInstagramReelUrl('https://instagram.com/kps.logistics/reel/DaiCMD8RwMs/?igsh=123');
  assert.equal(userScoped.valid, true);
  assert.equal(userScoped.shortcode, 'DaiCMD8RwMs');
  assert.equal(userScoped.canonicalUrl, 'https://www.instagram.com/reel/DaiCMD8RwMs/');
});

test('rejects empty, invalid, non-Instagram, and non-Reel Instagram URLs', () => {
  const badInputs = [
    '',
    '   ',
    'not-a-url',
    'javascript:alert(1)',
    'https://youtube.com/shorts/DaaUidCBPpn',
    'https://evil-instagram.com/reel/DaaUidCBPpn/',
    'https://www.instagram.com/p/DaaUidCBPpn/',
    'https://www.instagram.com/tv/DaaUidCBPpn/',
    'https://www.instagram.com/stories/user/123456/',
    'https://www.instagram.com/kpslogistics/',
    'https://www.instagram.com/reel/',
  ];
  for (const input of badInputs) {
    const res = parseInstagramReelUrl(input);
    assert.equal(res.valid, false, `Expected rejection for: "${input}"`);
    assert.ok(res.error && res.error.length > 0);
  }
});

test('Worker allows authorized admin WEBP cover upload under reels/images and blocks unauthenticated/non-admin users', async () => {
  objects.clear();
  const validWebpBytes = new Uint8Array([
    0x52, 0x49, 0x46, 0x46, 0x24, 0x00, 0x00, 0x00, 0x57, 0x45, 0x42, 0x50, 0x56, 0x50, 0x38, 0x20,
  ]);
  const fd = (file, prefix = 'reels/images') => {
    const form = new FormData();
    form.set('file', file);
    form.set('prefix', prefix);
    return form;
  };
  const callUpload = (token, file, prefix = 'reels/images') =>
    worker.fetch(
      new Request('https://api.test/api/admin/media/upload', {
        method: 'POST',
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: fd(file, prefix),
      }),
      { ENVIRONMENT: 'production', FIREBASE_PROJECT_ID: PROJECT, ALLOWED_ORIGINS: '', MEDIA_BUCKET: bucket },
      {}
    );

  const webpFile = new File([validWebpBytes], 'reel-cover.webp', { type: 'image/webp' });
  assert.equal((await callUpload(null, webpFile)).status, 401);
  assert.equal((await callUpload(await mintToken('public-visitor'), webpFile)).status, 403);

  const okRes = await callUpload(await mintToken('admin-uid'), webpFile);
  assert.equal(okRes.status, 201);
  const json = await okRes.json();
  assert.match(json.key, /^reels\/images\/[0-9a-f]{12}-reel-cover\.webp$/);
  assert.equal(json.url, `/api/media/${json.key}`);
  assert.equal(json.contentType, 'image/webp');
});

test('Worker enforces server-side WEBP signature/MIME/extension checks strictly on reels/images while preserving other paths', async () => {
  objects.clear();
  const adminToken = await mintToken('admin-uid');
  const webpBytes = new Uint8Array([
    0x52, 0x49, 0x46, 0x46, 0x24, 0x00, 0x00, 0x00, 0x57, 0x45, 0x42, 0x50, 0x56, 0x50, 0x38, 0x20,
  ]);
  const pngBytes = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d]);
  const jpgBytes = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46, 0x49, 0x46, 0x00, 0x01]);

  const callUpload = (file, prefix) => {
    const form = new FormData();
    form.set('file', file);
    form.set('prefix', prefix);
    return worker.fetch(
      new Request('https://api.test/api/admin/media/upload', {
        method: 'POST',
        headers: { Authorization: `Bearer ${adminToken}` },
        body: form,
      }),
      { ENVIRONMENT: 'production', FIREBASE_PROJECT_ID: PROJECT, ALLOWED_ORIGINS: '', MEDIA_BUCKET: bucket },
      {}
    );
  };

  // Rejected on reels/images and reels/images/
  const rejectedFiles = [
    new File([pngBytes], 'cover.png', { type: 'image/png' }),
    new File([jpgBytes], 'cover.jpg', { type: 'image/jpeg' }),
    new File([pngBytes], 'renamed-png.webp', { type: 'image/webp' }),
    new File([jpgBytes], 'renamed-jpg.webp', { type: 'image/webp' }),
    new File([webpBytes], 'wrong-ext.png', { type: 'image/webp' }),
    new File([webpBytes], 'wrong-mime.webp', { type: 'image/png' }),
  ];

  for (const file of rejectedFiles) {
    const res = await callUpload(file, 'reels/images');
    assert.equal(res.status, 400, `Expected HTTP 400 on reels/images for ${file.name} (${file.type})`);
    const errJson = await res.json();
    assert.match(errJson.error || errJson.message, /Only WEBP images are allowed/i);

    const upperRes = await callUpload(file, '/REELS/IMAGES/');
    assert.equal(upperRes.status, 400, `Expected HTTP 400 on /REELS/IMAGES/ for ${file.name}`);
  }

  // Path traversal rejected cleanly
  const traversalRes = await callUpload(
    new File([webpBytes], 'cover.webp', { type: 'image/webp' }),
    'reels/images/../gallery/images'
  );
  assert.equal(traversalRes.status, 400);

  // Other upload paths still allow PNG and JPEG
  const galleryPng = await callUpload(new File([pngBytes], 'photo.png', { type: 'image/png' }), 'gallery/images');
  assert.equal(galleryPng.status, 201);
  const awardsJpg = await callUpload(new File([jpgBytes], 'award.jpg', { type: 'image/jpeg' }), 'awards/images');
  assert.equal(awardsJpg.status, 201);
});

test('Firestore security rules restrict instagramReels writes to admins and public reads to active reels', () => {
  const rulesText = fs.readFileSync(path.join(rootDir, 'firestore.rules'), 'utf8');
  assert.match(rulesText, /match \/instagramReels\/\{reelId\}/);
  assert.match(rulesText, /allow read:\s*if \(resource != null && resource\.data\.isActive == true\) \|\| isAdmin\(\);/);
  assert.match(rulesText, /allow write:\s*if isAdmin\(\);/);
  assert.match(rulesText, /match \/site_settings\/instagramReelsSource/);
});

test('custom Reel thumbnail validator accepts genuine WEBP and rejects PNG, JPG, SVG, GIF, and renamed files', async () => {
  const webpBytes = new Uint8Array([
    0x52, 0x49, 0x46, 0x46, 0x24, 0x00, 0x00, 0x00, 0x57, 0x45, 0x42, 0x50, 0x56, 0x50, 0x38, 0x20,
  ]);
  const pngBytes = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d]);
  const jpgBytes = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46, 0x49, 0x46, 0x00, 0x01]);
  const gifBytes = new Uint8Array([0x47, 0x49, 0x46, 0x38, 0x39, 0x61, 0x01, 0x00, 0x01, 0x00, 0x00, 0x00]);
  const svgBytes = new TextEncoder().encode('<svg xmlns="http://www.w3.org/2000/svg"></svg>');

  // Valid WEBP passes
  const validWebp = new File([webpBytes], 'cover.webp', { type: 'image/webp' });
  assert.equal(await validateReelCustomThumbnailFile(validWebp), null);

  // Valid uppercase extension passes
  const validUpperWebp = new File([webpBytes], 'COVER.WEBP', { type: 'image/webp' });
  assert.equal(await validateReelCustomThumbnailFile(validUpperWebp), null);

  // PNG, JPG, JPEG, SVG, GIF rejected with exact error message
  const unsupported = [
    new File([pngBytes], 'cover.png', { type: 'image/png' }),
    new File([jpgBytes], 'cover.jpg', { type: 'image/jpeg' }),
    new File([jpgBytes], 'cover.jpeg', { type: 'image/jpeg' }),
    new File([gifBytes], 'cover.gif', { type: 'image/gif' }),
    new File([svgBytes], 'cover.svg', { type: 'image/svg+xml' }),
    // Renamed non-WEBP files disguised with .webp extension and image/webp MIME
    new File([pngBytes], 'fake-png.webp', { type: 'image/webp' }),
    new File([jpgBytes], 'fake-jpg.webp', { type: 'image/webp' }),
    new File([svgBytes], 'fake-svg.webp', { type: 'image/webp' }),
    // Valid bytes with wrong extension or wrong MIME
    new File([webpBytes], 'cover.png', { type: 'image/webp' }),
    new File([webpBytes], 'cover.webp', { type: 'image/png' }),
  ];

  for (const file of unsupported) {
    assert.equal(
      await validateReelCustomThumbnailFile(file),
      WEBP_ONLY_THUMBNAIL_ERROR,
      `Expected rejection for ${file.name} (${file.type})`
    );
  }
});
