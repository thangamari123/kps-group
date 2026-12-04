// Singleton loader for Instagram's official embed.js SDK.
// Ensures the external script is requested only once across the app lifecycle.

declare global {
  interface Window {
    instgrm?: {
      Embeds?: {
        process: (target?: HTMLElement) => void;
      };
    };
  }
}

const INSTAGRAM_EMBED_SCRIPT_SRC = 'https://www.instagram.com/embed.js';
const SCRIPT_DATA_ATTR = 'data-kps-instagram-embed';
const SCRIPT_LOAD_TIMEOUT_MS = 10000;

let embedLoadPromise: Promise<void> | null = null;

/**
 * Loads https://www.instagram.com/embed.js once and resolves when `window.instgrm.Embeds.process`
 * is ready. Resets internal promise on failure so subsequent user interactions can retry.
 */
export function loadInstagramEmbedScript(): Promise<void> {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return Promise.reject(new Error('Instagram embed script requires a browser environment.'));
  }

  if (typeof window.instgrm?.Embeds?.process === 'function') {
    return Promise.resolve();
  }

  if (embedLoadPromise) {
    return embedLoadPromise;
  }

  embedLoadPromise = new Promise<void>((resolve, reject) => {
    let settled = false;
    const timeoutId = window.setTimeout(() => {
      if (settled) return;
      settled = true;
      embedLoadPromise = null;
      reject(new Error('Timed out while loading Instagram embed SDK.'));
    }, SCRIPT_LOAD_TIMEOUT_MS);

    const succeed = () => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timeoutId);
      if (typeof window.instgrm?.Embeds?.process === 'function') {
        resolve();
      } else {
        embedLoadPromise = null;
        reject(new Error('Instagram embed SDK loaded without Embeds.process API.'));
      }
    };

    const fail = (message: string) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timeoutId);
      embedLoadPromise = null;
      reject(new Error(message));
    };

    const existingScript = document.querySelector<HTMLScriptElement>(
      `script[${SCRIPT_DATA_ATTR}="true"], script[src*="instagram.com/embed.js"]`
    );

    if (existingScript) {
      if (typeof window.instgrm?.Embeds?.process === 'function') {
        succeed();
        return;
      }
      if (existingScript.dataset.loadFailed === 'true') {
        existingScript.remove();
      } else {
        existingScript.addEventListener('load', succeed, { once: true });
        existingScript.addEventListener('error', () => fail('Failed to load Instagram embed SDK.'), {
          once: true,
        });
        return;
      }
    }

    const script = document.createElement('script');
    script.src = INSTAGRAM_EMBED_SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    script.setAttribute(SCRIPT_DATA_ATTR, 'true');

    script.addEventListener('load', succeed, { once: true });
    script.addEventListener(
      'error',
      () => {
        script.dataset.loadFailed = 'true';
        fail('Unable to load https://www.instagram.com/embed.js.');
      },
      { once: true }
    );

    document.body.appendChild(script);
  });

  return embedLoadPromise;
}

/**
 * Ensures embed.js is loaded and calls `window.instgrm.Embeds.process()` safely.
 */
export async function processInstagramEmbeds(): Promise<void> {
  await loadInstagramEmbedScript();
  if (typeof window.instgrm?.Embeds?.process === 'function') {
    window.instgrm.Embeds.process();
  }
}
