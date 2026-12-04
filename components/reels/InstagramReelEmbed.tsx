'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ExternalLink, AlertCircle, Film } from 'lucide-react';
import { parseInstagramReelUrl } from '@/lib/instagram-reels';
import { processInstagramEmbeds } from '@/lib/instagram-embed';
import InstagramIcon from './InstagramIcon';

export type EmbedStatus = 'idle' | 'loading' | 'ready' | 'unavailable';

interface InstagramReelEmbedProps {
  url: string;
  title?: string;
  mode?: 'preview' | 'player';
  lazy?: boolean;
  captioned?: boolean;
  onStatusChange?: (status: EmbedStatus) => void;
}

const EMBED_RENDER_TIMEOUT_MS = 9500;

export default function InstagramReelEmbed(props: InstagramReelEmbedProps) {
  const parsed = useMemo(() => parseInstagramReelUrl(props.url), [props.url]);
  const resetKey = `${parsed.valid ? parsed.canonicalUrl : 'invalid'}-${props.mode || 'player'}-${
    props.lazy ?? props.mode === 'preview'
  }`;

  return <InstagramReelEmbedInner key={resetKey} {...props} parsed={parsed} />;
}

interface InnerProps extends InstagramReelEmbedProps {
  parsed: ReturnType<typeof parseInstagramReelUrl>;
}

function InstagramReelEmbedInner({
  parsed,
  title,
  mode = 'player',
  lazy = mode === 'preview',
  captioned = false,
  onStatusChange,
}: InnerProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const embedHostRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(
    () => !lazy || (typeof window !== 'undefined' && typeof IntersectionObserver === 'undefined')
  );
  const [status, setStatus] = useState<EmbedStatus>(() => {
    if (!parsed.valid) return 'unavailable';
    return !lazy ? 'loading' : 'idle';
  });

  useEffect(() => {
    onStatusChange?.(status);
  }, [status, onStatusChange]);

  // Lazy-mount via IntersectionObserver for card previews so embeds load only when visible
  useEffect(() => {
    if (!lazy || shouldLoad || !parsed.valid) return;
    const target = wrapperRef.current;
    if (!target || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          setStatus('loading');
          observer.disconnect();
        }
      },
      { rootMargin: '140px 0px' }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [lazy, shouldLoad, parsed.valid]);

  // Mount official Instagram blockquote and process with singleton embed.js
  useEffect(() => {
    if (!shouldLoad || !parsed.valid || !parsed.canonicalUrl) return;
    const host = embedHostRef.current;
    if (!host) return;

    let active = true;
    let loadCheckTimeoutId: number | null = null;
    let overallTimeoutId: number | null = null;
    let postLoadCollapseTimeoutId: number | null = null;
    let iframeLoadHandler: (() => void) | null = null;
    let attachedIframe: HTMLIFrameElement | null = null;

    const markReady = () => {
      if (!active) return;
      if (overallTimeoutId !== null) window.clearTimeout(overallTimeoutId);
      if (loadCheckTimeoutId !== null) window.clearTimeout(loadCheckTimeoutId);
      setStatus('ready');
    };

    const markUnavailable = () => {
      if (!active) return;
      if (overallTimeoutId !== null) window.clearTimeout(overallTimeoutId);
      if (loadCheckTimeoutId !== null) window.clearTimeout(loadCheckTimeoutId);
      if (postLoadCollapseTimeoutId !== null) window.clearTimeout(postLoadCollapseTimeoutId);
      setStatus('unavailable');
    };

    const inspectHostForIframe = (): boolean => {
      const iframe = host.querySelector<HTMLIFrameElement>('iframe');
      if (!iframe) return false;

      if (attachedIframe !== iframe) {
        attachedIframe = iframe;
        iframe.setAttribute(
          'title',
          title || `Instagram Reel ${parsed.shortcode || ''}`
        );

        iframeLoadHandler = () => {
          if (!active) return;
          // Give Instagram embed.js a brief moment to postMessage its final height
          loadCheckTimeoutId = window.setTimeout(() => {
            if (!active) return;
            if (iframe.offsetHeight >= 80) {
              markReady();
            }
          }, 250);

          postLoadCollapseTimeoutId = window.setTimeout(() => {
            if (!active) return;
            if (iframe.offsetHeight < 60) {
              markUnavailable();
            } else {
              markReady();
            }
          }, 3000);
        };

        iframe.addEventListener('load', iframeLoadHandler, { once: true });
      }

      if (iframe.offsetHeight >= 100) {
        markReady();
      }
      return true;
    };

    const mutationObserver = new MutationObserver(() => {
      inspectHostForIframe();
    });
    mutationObserver.observe(host, { childList: true, subtree: true, attributes: true });

    overallTimeoutId = window.setTimeout(() => {
      if (!active) return;
      const iframe = host.querySelector<HTMLIFrameElement>('iframe');
      if (iframe && iframe.offsetHeight >= 80) {
        markReady();
      } else {
        markUnavailable();
      }
    }, EMBED_RENDER_TIMEOUT_MS);

    const frameId = window.requestAnimationFrame(() => {
      processInstagramEmbeds().catch(() => {
        if (active) {
          markUnavailable();
        }
      });
    });

    return () => {
      active = false;
      window.cancelAnimationFrame(frameId);
      mutationObserver.disconnect();
      if (overallTimeoutId !== null) window.clearTimeout(overallTimeoutId);
      if (loadCheckTimeoutId !== null) window.clearTimeout(loadCheckTimeoutId);
      if (postLoadCollapseTimeoutId !== null) window.clearTimeout(postLoadCollapseTimeoutId);
      if (attachedIframe && iframeLoadHandler) {
        attachedIframe.removeEventListener('load', iframeLoadHandler);
      }
    };
  }, [shouldLoad, parsed.valid, parsed.canonicalUrl, parsed.shortcode, title, captioned]);

  const canonicalUrl = parsed.canonicalUrl || '';

  return (
    <div
      ref={wrapperRef}
      className={`relative w-full ${
        mode === 'preview'
          ? 'h-full overflow-hidden kps-ig-embed-preview bg-[#072419]'
          : 'kps-ig-embed-frame flex flex-col items-center justify-center'
      }`}
    >
      {/* Loading / idle overlay before Instagram iframe finishes rendering */}
      {(status === 'idle' || status === 'loading') && (
        <div
          className={`${
            mode === 'preview'
              ? 'absolute inset-0 z-10 flex flex-col items-center justify-center p-5 text-center bg-gradient-to-br from-[#072419] via-[#0a3622] to-[#0b2e59] text-white'
              : 'w-full min-h-[420px] rounded-2xl border border-slate-200 bg-slate-50 flex flex-col items-center justify-center p-6 text-center'
          }`}
        >
          <div
            className={`w-10 h-10 rounded-full border-2 border-t-transparent animate-spin mb-3 ${
              mode === 'preview' ? 'border-[#ffc107]' : 'border-[#0f5132]'
            }`}
          />
          <p
            className={`text-xs font-semibold ${
              mode === 'preview' ? 'text-emerald-100' : 'text-slate-600'
            }`}
          >
            Loading Instagram Reel...
          </p>
        </div>
      )}

      {/* Unavailable / private / blocked fallback */}
      {status === 'unavailable' && (
        <div
          className={`${
            mode === 'preview'
              ? 'relative z-20 w-full h-full flex flex-col items-center justify-center p-5 text-center bg-gradient-to-br from-[#072419] via-[#0a3622] to-[#0b2e59] text-white'
              : 'w-full min-h-[360px] rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-50 to-white flex flex-col items-center justify-center p-6 text-center'
          }`}
        >
          <div
            className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-3.5 ${
              mode === 'preview'
                ? 'bg-white/10 border border-white/20 text-[#ffc107]'
                : 'bg-[#0f5132]/10 border border-[#0f5132]/20 text-[#0f5132]'
            }`}
          >
            {mode === 'preview' ? (
              <Film className="w-6 h-6" aria-hidden="true" />
            ) : (
              <AlertCircle className="w-6 h-6" aria-hidden="true" />
            )}
          </div>

          <span
            className={`inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full mb-2.5 ${
              mode === 'preview'
                ? 'bg-white/10 text-emerald-100 border border-white/15'
                : 'bg-amber-50 text-amber-800 border border-amber-200'
            }`}
          >
            <InstagramIcon className="w-3 h-3" />
            <span>Embed Unavailable</span>
          </span>

          <p
            className={`text-xs sm:text-sm font-bold leading-snug mb-1.5 ${
              mode === 'preview' ? 'text-white' : 'text-[#0b2e59]'
            }`}
          >
            {mode === 'preview'
              ? 'Playback unavailable in embedded preview'
              : 'Unable to play this Reel inside the page'}
          </p>

          <p
            className={`text-[11px] sm:text-xs leading-relaxed max-w-[260px] mb-4 ${
              mode === 'preview' ? 'text-emerald-100/80' : 'text-slate-600'
            }`}
          >
            This Reel may be private, deleted, age/region restricted, or blocked by browser privacy settings.
          </p>

          {canonicalUrl && (
            <a
              href={canonicalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                mode === 'preview'
                  ? 'bg-[#ffc107] hover:bg-[#ffcd39] text-[#073B2C]'
                  : 'bg-[#0f5132] hover:bg-[#0a3622] text-white'
              }`}
            >
              <span>View on Instagram</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      )}

      {/* Official Instagram Embed Blockquote Host */}
      {parsed.valid && canonicalUrl && shouldLoad && status !== 'unavailable' && (
        <div
          ref={embedHostRef}
          className={`w-full ${
            mode === 'preview'
              ? 'pointer-events-none select-none -mt-[54px] min-h-full'
              : status === 'ready'
              ? 'w-full'
              : 'absolute inset-0 opacity-0 pointer-events-none overflow-hidden'
          }`}
        >
          <blockquote
            key={`${canonicalUrl}-${captioned ? 'cap' : 'nocap'}`}
            className="instagram-media"
            data-instgrm-permalink={canonicalUrl}
            data-instgrm-version="14"
            {...(captioned ? { 'data-instgrm-captioned': '' } : {})}
            style={{
              background: '#ffffff',
              border: 0,
              borderRadius: '12px',
              margin: '0 auto',
              maxWidth: '540px',
              minWidth: '0px',
              padding: 0,
              width: '100%',
            }}
          />
        </div>
      )}
    </div>
  );
}
