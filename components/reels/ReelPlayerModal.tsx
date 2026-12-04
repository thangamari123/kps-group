'use client';

import React, { useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import type { InstagramReelItem } from '@/lib/cms-types';
import { parseInstagramReelUrl } from '@/lib/instagram-reels';
import InstagramReelEmbed from './InstagramReelEmbed';
import InstagramIcon from './InstagramIcon';

interface ReelPlayerModalProps {
  reel: InstagramReelItem | null;
  reels?: InstagramReelItem[];
  onClose: () => void;
  onSelectReel?: (reel: InstagramReelItem) => void;
}

export default function ReelPlayerModal({
  reel,
  reels = [],
  onClose,
  onSelectReel,
}: ReelPlayerModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const currentIndex = reel ? reels.findIndex((r) => r.id === reel.id) : -1;
  const hasMultiple = reels.length > 1 && currentIndex !== -1 && typeof onSelectReel === 'function';

  const handlePrev = () => {
    if (!hasMultiple || !onSelectReel) return;
    const prevIdx = (currentIndex - 1 + reels.length) % reels.length;
    onSelectReel(reels[prevIdx]);
  };

  const handleNext = () => {
    if (!hasMultiple || !onSelectReel) return;
    const nextIdx = (currentIndex + 1) % reels.length;
    onSelectReel(reels[nextIdx]);
  };

  // Lock background scroll, manage focus, trap Tab key, and support Escape close
  useEffect(() => {
    if (!reel) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'ArrowLeft' && hasMultiple && onSelectReel) {
        event.preventDefault();
        const prevIdx = (currentIndex - 1 + reels.length) % reels.length;
        onSelectReel(reels[prevIdx]);
        return;
      }

      if (event.key === 'ArrowRight' && hasMultiple && onSelectReel) {
        event.preventDefault();
        const nextIdx = (currentIndex + 1) % reels.length;
        onSelectReel(reels[nextIdx]);
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;

      if (
        previousFocusRef.current &&
        document.contains(previousFocusRef.current) &&
        typeof previousFocusRef.current.focus === 'function'
      ) {
        previousFocusRef.current.focus();
      }
    };
  }, [reel, currentIndex, hasMultiple, reels, onSelectReel, onClose]);

  const parsedUrl = reel ? parseInstagramReelUrl(reel.instagramUrl) : null;
  const canonicalUrl = parsedUrl?.canonicalUrl || reel?.instagramUrl || '';

  return (
    <AnimatePresence>
      {reel && (
        <motion.div
          key="kps-reel-player-backdrop"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-5 bg-slate-950/80 backdrop-blur-xs"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="kps-reel-modal-title"
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.96, y: 14 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: 10 }
            }
            transition={{
              duration: prefersReducedMotion ? 0 : 0.24,
              ease: [0.16, 1, 0.3, 1],
            }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-[94vw] sm:w-full max-w-[460px] max-h-[92vh] bg-white rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col"
          >
            {/* Modal Header */}
            <div className="px-4 py-3 sm:px-5 sm:py-3.5 border-b border-slate-100 flex items-center justify-between gap-3 bg-white shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#0f5132] to-[#146c43] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <InstagramIcon className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <h3
                    id="kps-reel-modal-title"
                    className="text-xs sm:text-sm font-extrabold text-[#0b2e59] truncate"
                  >
                    {reel.title?.trim() || 'KPS Logistics in Motion'}
                  </h3>
                  <span className="block text-[10px] font-semibold text-slate-500">
                    Instagram Reel • {reel.shortcode}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {hasMultiple && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous Reel"
                      className="w-8 h-8 rounded-full border border-slate-200 bg-slate-50 hover:bg-[#0f5132] hover:text-white hover:border-[#0f5132] text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next Reel"
                      className="w-8 h-8 rounded-full border border-slate-200 bg-slate-50 hover:bg-[#0f5132] hover:text-white hover:border-[#0f5132] text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close Reel player"
                  className="w-8 h-8 rounded-full bg-slate-100 hover:bg-[#0b2e59] text-slate-600 hover:text-white flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ffc107] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Official Instagram Reel Embed Viewport */}
            <div className="flex-1 overflow-y-auto overscroll-contain p-3 sm:p-4 bg-slate-50/70">
              <InstagramReelEmbed
                key={canonicalUrl}
                url={canonicalUrl}
                title={reel.title || `KPS Instagram Reel (${reel.shortcode})`}
                mode="player"
                lazy={false}
                captioned={false}
              />

              {reel.description?.trim() && (
                <p className="mt-3 text-xs text-slate-600 leading-relaxed px-1">
                  {reel.description}
                </p>
              )}
            </div>

            {/* Footer Link (User-initiated only, never automatic redirect) */}
            {canonicalUrl && (
              <div className="px-4 py-2.5 sm:px-5 border-t border-slate-100 bg-white flex items-center justify-between gap-2 text-[11px] text-slate-500 shrink-0">
                <span className="truncate font-medium">
                  Official Instagram Embed Player
                </span>
                <a
                  href={canonicalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-[#0f5132] hover:text-[#0b2e59] shrink-0"
                >
                  <span>Open on Instagram</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
