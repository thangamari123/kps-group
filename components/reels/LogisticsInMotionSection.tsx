'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight, Film } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import { instagramReelsCms } from '@/lib/cms-firestore';
import type { InstagramReelItem } from '@/lib/cms-types';
import { INITIAL_INSTAGRAM_REELS } from '@/lib/instagram-reels';
import ReelCard from './ReelCard';
import ReelPlayerModal from './ReelPlayerModal';
import InstagramIcon from './InstagramIcon';

const FALLBACK_INITIAL_REELS: InstagramReelItem[] = INITIAL_INSTAGRAM_REELS.map((seed) => ({
  ...seed,
  createdAt: null,
  updatedAt: null,
}));

export default function LogisticsInMotionSection() {
  const [reels, setReels] = useState<InstagramReelItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeModalReel, setActiveModalReel] = useState<InstagramReelItem | null>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [interactionTick, setInteractionTick] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const activeSlideRef = useRef(0);

  useEffect(() => {
    let isMounted = true;

    async function loadActiveReels() {
      try {
        const activeList = await instagramReelsCms.getActive();
        if (!isMounted) return;

        if (activeList && activeList.length > 0) {
          setReels(activeList);
          setLoading(false);
          return;
        }

        const managedStatus = await instagramReelsCms.isManagedInAdmin();
        if (!isMounted) return;

        if (managedStatus === 'unmanaged') {
          setReels(FALLBACK_INITIAL_REELS);
        } else {
          // Either explicitly managed with 0 active reels, or Firestore read failed (never fall back on error)
          setReels([]);
        }
        setLoading(false);
      } catch (err) {
        console.error('Failed to load Instagram Reels from Firestore:', err);
        if (isMounted) {
          setReels([]);
          setLoading(false);
        }
      }
    }

    loadActiveReels();
    return () => {
      isMounted = false;
    };
  }, []);

  const getStride = useCallback((el: HTMLDivElement): number => {
    const firstSlide = el.querySelector<HTMLElement>('[data-reel-slide="true"]');
    if (!firstSlide) return 0;
    const computedGap = parseFloat(window.getComputedStyle(el).columnGap || '0') || 0;
    return firstSlide.offsetWidth + computedGap;
  }, []);

  const updateScrollButtons = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScrollLeft = el.scrollWidth - el.clientWidth;
    setCanScrollPrev(el.scrollLeft > 4);
    setCanScrollNext(maxScrollLeft - el.scrollLeft > 4);
    const stride = getStride(el);
    if (stride > 0) {
      activeSlideRef.current = Math.round(el.scrollLeft / stride);
    }
  }, [getStride]);

  useEffect(() => {
    const el = trackRef.current;
    if (el && !loading && reels.length > 0) {
      el.scrollLeft = 0;
      activeSlideRef.current = 0;
    }
    updateScrollButtons();

    const handleResize = () => {
      const container = trackRef.current;
      if (container && window.innerWidth < 640) {
        const stride = getStride(container);
        if (stride > 0) {
          container.scrollLeft = activeSlideRef.current * stride;
        }
      }
      updateScrollButtons();
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [reels.length, loading, getStride, updateScrollButtons]);

  const scrollByCards = (direction: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const stride = getStride(el);
    if (stride <= 0) return;

    const currentIndex = Math.round(el.scrollLeft / stride);
    const targetIndex =
      direction === 'next'
        ? Math.min(reels.length - 1, currentIndex + 1)
        : Math.max(0, currentIndex - 1);

    activeSlideRef.current = targetIndex;
    setInteractionTick((prev) => prev + 1);
    el.scrollTo({
      left: targetIndex * stride,
      behavior: 'smooth',
    });
  };

  // Automatic horizontal sliding (pauses on hover, touch, modal open, hidden tab, or reduced motion)
  useEffect(() => {
    if (loading || reels.length <= 1 || isPaused || activeModalReel || prefersReducedMotion) {
      return;
    }

    const intervalId = window.setInterval(() => {
      if (typeof document !== 'undefined' && document.visibilityState === 'hidden') {
        return;
      }
      const el = trackRef.current;
      if (!el) return;

      const maxScrollLeft = el.scrollWidth - el.clientWidth;
      if (maxScrollLeft <= 4) return;

      const stride = getStride(el);
      if (stride <= 0) return;

      if (el.scrollLeft >= maxScrollLeft - 4) {
        activeSlideRef.current = 0;
        el.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        const nextIndex = Math.round(el.scrollLeft / stride) + 1;
        activeSlideRef.current = nextIndex;
        el.scrollTo({
          left: Math.min(maxScrollLeft, nextIndex * stride),
          behavior: 'smooth',
        });
      }
    }, 4000);

    return () => window.clearInterval(intervalId);
  }, [loading, reels.length, isPaused, activeModalReel, prefersReducedMotion, interactionTick, getStride]);

  // Hide section cleanly when Admin explicitly deactivated/deleted all reels
  if (!loading && reels.length === 0) {
    return null;
  }

  return (
    <section
      id="logistics-in-motion"
      className="relative py-7 sm:py-14 md:py-16 bg-gradient-to-b from-[#061e15] via-[#08281d] to-[#051811] text-white border-t border-white/10 overflow-hidden"
    >
      {/* Subtle Ambient Glow */}
      <div
        className="absolute -top-24 -right-24 w-72 sm:w-96 h-72 sm:h-96 rounded-full bg-[#146c43]/20 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        {/* Compact Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-2.5 sm:gap-5 mb-4 sm:mb-8">
          <div className="max-w-xl">
            <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-white/10 text-[#ffc107] font-bold text-[10px] sm:text-[11px] uppercase tracking-wider border border-[#ffc107]/35 mb-2 backdrop-blur-xs">
              <InstagramIcon className="w-3 h-3 text-[#ffc107]" />
              <span>Official Reels</span>
            </div>

            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-tight">
              Logistics in Motion
            </h2>
            <p className="text-xs sm:text-sm md:text-[15px] text-emerald-100/80 mt-1.5 leading-relaxed">
              Explore our operations, shipments and logistics solutions through real moments from KPS.
            </p>
          </div>

          {/* Carousel Controls + View All Reels CTA */}
          <div className="flex items-center justify-between md:justify-end gap-2.5 shrink-0">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollByCards('prev')}
                disabled={!canScrollPrev}
                aria-label="Previous Reels"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/10 border border-white/15 text-white hover:bg-[#ffc107] hover:text-[#072419] hover:border-[#ffc107] disabled:opacity-30 disabled:hover:bg-white/10 disabled:hover:text-white disabled:hover:border-white/15 flex items-center justify-center transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCards('next')}
                disabled={!canScrollNext}
                aria-label="Next Reels"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/10 border border-white/15 text-white hover:bg-[#ffc107] hover:text-[#072419] hover:border-[#ffc107] disabled:opacity-30 disabled:hover:bg-white/10 disabled:hover:text-white disabled:hover:border-white/15 flex items-center justify-center transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              </button>
            </div>

            <Link
              href="/reels"
              className="inline-flex items-center gap-1.5 px-3 py-2 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl bg-[#ffc107] hover:bg-[#ffcd39] text-[#072419] font-extrabold text-[11px] sm:text-xs shadow-sm transition-colors"
            >
              <Film className="w-3.5 h-3.5 text-[#072419]" aria-hidden="true" />
              <span>View All Reels</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#072419]" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Horizontal Swipe & Auto-Slide Carousel (Mobile: 1 centered 78vw card, max 330px; Desktop/Tablet: preserved) */}
        <div
          ref={trackRef}
          onScroll={updateScrollButtons}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => {
            setIsPaused(false);
            setInteractionTick((prev) => prev + 1);
          }}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          aria-label="KPS Logistics Instagram Reels Carousel"
          className="no-scrollbar flex gap-0 sm:gap-4 lg:gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-1 -mx-4 sm:mx-0"
        >
          {loading
            ? [0, 1, 2, 3].map((slot) => (
                <div
                  key={slot}
                  data-reel-slide="true"
                  className="w-full shrink-0 snap-center flex justify-center sm:block sm:w-[calc((100%-24px)/2.4)] md:w-[calc((100%-32px)/3)] lg:w-[calc((100%-60px)/4)]"
                >
                  <div className="w-[78vw] max-w-[330px] sm:w-full sm:max-w-none rounded-xl sm:rounded-2xl bg-[#0b2c20] border border-white/10 overflow-hidden animate-pulse">
                    <div className="aspect-[9/16] sm:aspect-[9/14] bg-white/5" />
                    <div className="p-3 space-y-1.5">
                      <div className="h-3.5 w-3/4 bg-white/10 rounded" />
                      <div className="h-2.5 w-1/2 bg-white/5 rounded" />
                    </div>
                  </div>
                </div>
              ))
            : reels.map((reel) => (
                <div
                  key={reel.id}
                  data-reel-slide="true"
                  className="w-full shrink-0 snap-center flex justify-center sm:block sm:snap-start sm:w-[calc((100%-24px)/2.4)] md:w-[calc((100%-32px)/3)] lg:w-[calc((100%-60px)/4)]"
                >
                  <div className="w-[78vw] max-w-[330px] sm:w-full sm:max-w-none h-full">
                    <ReelCard
                      reel={reel}
                      onPlay={(selected) => setActiveModalReel(selected)}
                      lazyEmbed={true}
                      theme="dark"
                    />
                  </div>
                </div>
              ))}
        </div>
      </div>

      {/* In-Site Modal Video Player */}
      <ReelPlayerModal
        reel={activeModalReel}
        reels={reels}
        onClose={() => setActiveModalReel(null)}
        onSelectReel={(nextReel) => setActiveModalReel(nextReel)}
      />
    </section>
  );
}
