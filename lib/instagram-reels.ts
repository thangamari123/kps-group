// Utilities for validating, canonicalizing, and seeding Instagram Reel URLs.

export interface ParsedInstagramReelUrl {
  valid: boolean;
  shortcode?: string;
  canonicalUrl?: string;
  embedUrl?: string;
  error?: string;
}

export interface InitialInstagramReelSeed {
  id: string;
  instagramUrl: string;
  shortcode: string;
  title: string;
  description: string;
  isActive: boolean;
  displayOrder: number;
}

const ALLOWED_INSTAGRAM_HOSTS = new Set([
  'instagram.com',
  'www.instagram.com',
  'm.instagram.com',
]);

// Reserved first path segments that are not Instagram usernames
const RESERVED_PATH_PREFIXES = new Set([
  'p',
  'tv',
  'stories',
  'explore',
  'accounts',
  'direct',
  'about',
  'legal',
  'developer',
]);

/**
 * Validates an Instagram Reel URL, extracts its shortcode, and returns a
 * canonical URL stripped of tracking query parameters and hash fragments.
 *
 * Accepts:
 *  - https://www.instagram.com/reel/SHORTCODE/
 *  - https://instagram.com/reel/SHORTCODE/?igsh=...
 *  - https://m.instagram.com/reels/SHORTCODE/
 *  - https://www.instagram.com/{username}/reel/SHORTCODE/
 *
 * Rejects non-Instagram domains, empty values, malformed URLs, and
 * non-Reel formats (/p/, /tv/, /stories/, profiles, etc.).
 */
export function parseInstagramReelUrl(rawInput: string | null | undefined): ParsedInstagramReelUrl {
  const trimmed = typeof rawInput === 'string' ? rawInput.trim() : '';
  if (!trimmed) {
    return { valid: false, error: 'Instagram Reel URL is required.' };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return {
      valid: false,
      error: 'Enter a valid full URL starting with https://www.instagram.com/reel/...',
    };
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return { valid: false, error: 'URL must use https:// protocol.' };
  }

  const host = parsed.hostname.toLowerCase();
  if (!ALLOWED_INSTAGRAM_HOSTS.has(host)) {
    return {
      valid: false,
      error: 'Only instagram.com Reel URLs are supported.',
    };
  }

  const pathname = parsed.pathname.replace(/\/{2,}/g, '/');

  // Match /reel/{shortcode} or /reels/{shortcode}
  let match = pathname.match(/^\/reels?\/([A-Za-z0-9_-]{4,64})\/?$/);
  if (!match) {
    // Also support /{username}/reel/{shortcode}
    const profileReelMatch = pathname.match(/^\/([A-Za-z0-9._]{1,30})\/reels?\/([A-Za-z0-9_-]{4,64})\/?$/);
    if (profileReelMatch && !RESERVED_PATH_PREFIXES.has(profileReelMatch[1].toLowerCase())) {
      match = [profileReelMatch[0], profileReelMatch[2]];
    }
  }

  if (!match || !match[1]) {
    return {
      valid: false,
      error: 'Unsupported Instagram URL format. Paste a public Reel URL like https://www.instagram.com/reel/SHORTCODE/.',
    };
  }

  const shortcode = match[1];
  const canonicalUrl = `https://www.instagram.com/reel/${shortcode}/`;
  const embedUrl = `https://www.instagram.com/reel/${shortcode}/embed/`;

  return {
    valid: true,
    shortcode,
    canonicalUrl,
    embedUrl,
  };
}

export const WEBP_ONLY_THUMBNAIL_ERROR = 'Only WEBP images are allowed for custom thumbnails.';
const MAX_REEL_THUMBNAIL_BYTES = 20 * 1024 * 1024;

/**
 * Validates that a selected custom Reel thumbnail is a genuine WEBP image:
 * checks `.webp` extension, `image/webp` MIME type, RIFF/WEBP magic header bytes,
 * and file size before uploading to storage.
 */
export async function validateReelCustomThumbnailFile(file: File): Promise<string | null> {
  if (!file) {
    return WEBP_ONLY_THUMBNAIL_ERROR;
  }

  const hasWebpExtension = /\.webp$/i.test((file.name || '').trim());
  const hasWebpMime = (file.type || '').trim().toLowerCase() === 'image/webp';
  if (!hasWebpExtension || !hasWebpMime) {
    return WEBP_ONLY_THUMBNAIL_ERROR;
  }

  try {
    const header = new Uint8Array(await file.slice(0, 12).arrayBuffer());
    const isRiff =
      header.length >= 12 &&
      header[0] === 0x52 && // R
      header[1] === 0x49 && // I
      header[2] === 0x46 && // F
      header[3] === 0x46;   // F
    const isWebp =
      header[8] === 0x57 &&  // W
      header[9] === 0x45 &&  // E
      header[10] === 0x42 && // B
      header[11] === 0x50;   // P

    if (!isRiff || !isWebp) {
      return WEBP_ONLY_THUMBNAIL_ERROR;
    }
  } catch {
    return WEBP_ONLY_THUMBNAIL_ERROR;
  }

  if (file.size > MAX_REEL_THUMBNAIL_BYTES) {
    return `Image is too large (${(file.size / (1024 * 1024)).toFixed(1)} MB). Maximum limit is 20 MB.`;
  }

  return null;
}

export const INITIAL_INSTAGRAM_REEL_URLS = [
  'https://www.instagram.com/reel/DaaUidCBPpn/',
  'https://www.instagram.com/reel/DaiCMD8RwMs/',
  'https://www.instagram.com/reel/DgKdOr0RHhY/',
  'https://www.instagram.com/reel/DeHRfQFBpE6/',
  'https://www.instagram.com/reel/De_9D0Dx0Tq/',
] as const;

/**
 * Deterministic initial seed records matching the five supplied Reel URLs.
 * Document IDs use `initial-reel-${shortcode}` to guarantee idempotency.
 */
export const INITIAL_INSTAGRAM_REELS: InitialInstagramReelSeed[] = INITIAL_INSTAGRAM_REEL_URLS.map(
  (url, index) => {
    const parsed = parseInstagramReelUrl(url);
    const shortcode = parsed.shortcode || `reel-${index + 1}`;
    return {
      id: `initial-reel-${shortcode}`,
      instagramUrl: parsed.canonicalUrl || url,
      shortcode,
      title: '',
      description: '',
      isActive: true,
      displayOrder: index + 1,
    };
  }
);
