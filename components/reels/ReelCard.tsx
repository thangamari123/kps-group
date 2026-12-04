'use client';

import React, { useState } from 'react';
import { Play } from 'lucide-react';
import type { InstagramReelItem } from '@/lib/cms-types';
import { cmsApi } from '@/lib/cms-api';
import InstagramReelEmbed, { type EmbedStatus } from './InstagramReelEmbed';
import InstagramIcon from './InstagramIcon';

interface ReelCardProps {
  reel: InstagramReelItem;
  onPlay: (reel: InstagramReelItem) => void;
  lazyEmbed?: boolean;
  theme?: 'dark' | 'light';
}

export default function ReelCard({
  reel,
  onPlay,
  lazyEmbed = true,
  theme = 'light',
}: ReelCardProps) {
  const [customImgError, setCustomImgError] = useState(false);
  const [embedStatus, setEmbedStatus] = useState<EmbedStatus>('idle');

  const resolvedThumbnail =
    reel.thumbnailUrl && !customImgError ? cmsApi.resolveMediaUrl(reel.thumbnailUrl) : '';
  const hasCustomThumbnail = Boolean(resolvedThumbnail);

  const displayTitle = reel.title?.trim() || 'KPS Logistics in Motion';
  const displayDesc = reel.description?.trim() || '';
  const isPlayable = hasCustomThumbnail || embedStatus !== 'unavailable';
  const isDark = theme === 'dark';

  return (
    <article
      className={`group flex flex-col rounded-xl sm:rounded-2xl transition-all duration-300 overflow-hidden h-full ${
        isDark
          ? 'bg-[#0b2c20] border border-white/12 hover:border-[#ffc107]/60 shadow-[0_10px_28px_rgba(0,0,0,0.35)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.5)]'
          : 'bg-white border border-slate-200/90 hover:border-[#0f5132]/50 shadow-xs hover:shadow-lg'
      }`}
    >
      {/* Compact Vertical Reel Media Frame (9:16 on mobile, preserved on tablet/desktop) */}
      <div className="relative w-full aspect-[9/16] sm:aspect-[9/14] bg-[#051a12] overflow-hidden">
        {hasCustomThumbnail ? (
          <img
            src={resolvedThumbnail}
            alt={displayTitle}
            loading="lazy"
            decoding="async"
            onError={() => setCustomImgError(true)}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <InstagramReelEmbed
            url={reel.instagramUrl}
            title={displayTitle}
            mode="preview"
            lazy={lazyEmbed}
            captioned={false}
            onStatusChange={setEmbedStatus}
          />
        )}

        {/* Interactive Play Trigger Overlay (only rendered when playable) */}
        {isPlayable && (
          <button
            type="button"
            onClick={() => onPlay(reel)}
            aria-label={`Play ${displayTitle} inside KPS website`}
            className="absolute inset-0 z-10 flex flex-col justify-between p-2 sm:p-3 text-left bg-gradient-to-t from-[#04150f]/85 via-[#072419]/10 to-[#04150f]/35 hover:via-[#072419]/20 transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#ffc107] cursor-pointer"
          >
            {/* Top Badge Row */}
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/50 backdrop-blur-md text-white border border-white/15 text-[10px] font-bold tracking-wider uppercase shadow-xs">
                <InstagramIcon className="w-3 h-3 text-[#ffc107]" />
                <span>Reel</span>
              </span>
            </div>

            {/* Center Play Button */}
            <div className="flex items-center justify-center my-auto">
              <span className="w-12 h-12 rounded-full bg-white/95 group-hover:bg-[#ffc107] text-[#0f5132] group-hover:text-[#072419] flex items-center justify-center shadow-xl border-2 border-white/80 transition-all duration-300 group-hover:scale-110">
                <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
              </span>
            </div>

            {/* Bottom Subtle Action Prompt */}
            <div className="flex items-center justify-between gap-2 pt-1">
              <span className="inline-flex items-center text-[11px] font-bold text-white bg-[#0f5132]/90 backdrop-blur-xs px-2.5 py-0.5 rounded-full border border-white/15">
                Watch Reel
              </span>
            </div>
          </button>
        )}
      </div>

      {/* Compact Card Metadata Footer */}
      <div
        className={`px-3.5 py-2.5 sm:py-3 flex-1 flex flex-col justify-between border-t ${
          isDark ? 'bg-[#0b2c20] border-white/10' : 'bg-white border-slate-100'
        }`}
      >
        <div>
          <h3
            className={`text-[13px] font-extrabold transition-colors line-clamp-1 ${
              isDark
                ? 'text-white group-hover:text-[#ffc107]'
                : 'text-[#0b2e59] group-hover:text-[#0f5132]'
            }`}
          >
            {displayTitle}
          </h3>
          {displayDesc ? (
            <p
              className={`text-[11px] mt-0.5 line-clamp-1 leading-snug ${
                isDark ? 'text-emerald-100/75' : 'text-slate-600'
              }`}
            >
              {displayDesc}
            </p>
          ) : (
            <p
              className={`text-[11px] mt-0.5 font-medium truncate ${
                isDark ? 'text-emerald-200/65' : 'text-slate-500'
              }`}
            >
              KPS Operations Showcase
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
