import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Star, Users, Video } from 'lucide-react';

const BRAND_LOGOS = [
  { name: 'HYPERION', symbol: '◈' },
  { name: 'NEXUS MEDIA', symbol: '▲' },
  { name: 'PULSE CREATIVE', symbol: '✦' },
  { name: 'SYNAPSE AI', symbol: '❖' },
  { name: 'AURA STUDIOS', symbol: '●' },
  { name: 'VORTEX LABS', symbol: '◆' },
];

export const SocialProof: React.FC = () => {
  return (
    <section className="py-12 border-y border-surface-border bg-surface-soft/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Metric Highlights */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pb-10 border-b border-surface-border/60 text-center">
          <div className="flex flex-col items-center">
            <span className="text-2xl sm:text-3xl font-extrabold text-surface-text tracking-tight">
              1,250,000+
            </span>
            <span className="text-xs font-medium text-surface-muted mt-1 flex items-center gap-1">
              <Video className="w-3.5 h-3.5 text-violet-600" /> Videos Rendered
            </span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-2xl sm:text-3xl font-extrabold text-surface-text tracking-tight">
              98.7%
            </span>
            <span className="text-xs font-medium text-surface-muted mt-1 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-violet-600" /> Transcription Accuracy
            </span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-2xl sm:text-3xl font-extrabold text-surface-text tracking-tight">
              10x
            </span>
            <span className="text-xs font-medium text-surface-muted mt-1 flex items-center gap-1">
              <Star className="w-3.5 h-3.5 text-violet-600" /> Faster Production
            </span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-2xl sm:text-3xl font-extrabold text-surface-text tracking-tight">
              450k+
            </span>
            <span className="text-xs font-medium text-surface-muted mt-1 flex items-center gap-1">
              <Users className="w-3.5 h-3.5 text-violet-600" /> Active Creators
            </span>
          </div>
        </div>

        {/* Minimal Monochrome Brand Logos */}
        <div className="pt-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-surface-subtle mb-6">
            Trusted by creators, marketers and teams worldwide
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-14 opacity-75 hover:opacity-100 transition-opacity">
            {BRAND_LOGOS.map((brand, idx) => (
              <motion.div
                key={brand.name}
                whileHover={{ scale: 1.05, color: '#7C3AED' }}
                className="flex items-center gap-2 text-surface-muted font-bold text-sm tracking-wider cursor-default select-none transition-colors"
              >
                <span className="text-violet-500 text-base">{brand.symbol}</span>
                <span className="font-extrabold">{brand.name}</span>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
