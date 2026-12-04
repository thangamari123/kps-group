'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Film } from 'lucide-react';
import PageHero from '@/components/common/PageHero';
import { instagramReelsCms } from '@/lib/cms-firestore';
import type { InstagramReelItem } from '@/lib/cms-types';
import { INITIAL_INSTAGRAM_REELS } from '@/lib/instagram-reels';
import ReelCard from './ReelCard';
import ReelPlayerModal from './ReelPlayerModal';

const FALLBACK_INITIAL_REELS: InstagramReelItem[] = INITIAL_INSTAGRAM_REELS.map((seed) => ({
  ...seed,
  createdAt: null,
  updatedAt: null,
}));

export default function ReelsDirectoryContent() {
  const [reels, setReels] = useState<InstagramReelItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [activeModalReel, setActiveModalReel] = useState<InstagramReelItem | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadReels() {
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
        } else if (managedStatus === 'managed') {
          setReels([]);
        } else {
          setReels([]);
          setLoadError(true);
        }
        setLoading(false);
      } catch (err) {
        console.error('Failed to load Reels from Firestore:', err);
        if (isMounted) {
          setReels([]);
          setLoadError(true);
          setLoading(false);
        }
      }
    }

    loadReels();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="bg-white">
      <PageHero
        title="Logistics in Motion"
        description="Explore our operations, shipments and logistics solutions through real moments from KPS."
        bgImage="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1920&q=80"
      />

      <section className="py-10 sm:py-14 md:py-16 bg-[#f6f9f7] text-brand-gray-dark">
        <div className="max-w-6xl mx-auto px-3 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 sm:mb-8">
            <Link
              href="/#logistics-in-motion"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0f5132] hover:text-[#0b2e59] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Homepage</span>
            </Link>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-600">
              <Film className="w-3.5 h-3.5 text-[#0f5132]" />
              <span>{reels.length} Active Reel{reels.length === 1 ? '' : 's'}</span>
            </span>
          </div>

          {loading ? (
            <div className="py-20 text-center">
              <div className="w-10 h-10 border-3 border-[#0f5132] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
              <p className="text-xs font-medium text-slate-500">Loading KPS Reels...</p>
            </div>
          ) : loadError ? (
            <div className="text-center py-20 border-2 border-dashed border-slate-200 rounded-2xl bg-white max-w-2xl mx-auto px-4">
              <Film className="w-10 h-10 text-slate-400 mx-auto mb-3" />
              <h2 className="text-lg font-bold text-[#0b2e59]">Unable to load Reels</h2>
              <p className="text-sm text-slate-600 mt-1">
                Please refresh the page or check back shortly.
              </p>
            </div>
          ) : reels.length === 0 ? (
            <div className="text-center py-20 border-2 border-dashed border-slate-200 rounded-2xl bg-white max-w-2xl mx-auto px-4">
              <Film className="w-10 h-10 text-slate-400 mx-auto mb-3" />
              <h2 className="text-lg font-bold text-[#0b2e59]">No active Reels right now</h2>
              <p className="text-sm text-slate-600 mt-1">
                Check back soon for new KPS operational highlights and shipment moments.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
              {reels.map((reel) => (
                <ReelCard
                  key={reel.id}
                  reel={reel}
                  onPlay={(selected) => setActiveModalReel(selected)}
                  lazyEmbed={true}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <ReelPlayerModal
        reel={activeModalReel}
        reels={reels}
        onClose={() => setActiveModalReel(null)}
        onSelectReel={(nextReel) => setActiveModalReel(nextReel)}
      />
    </div>
  );
}
