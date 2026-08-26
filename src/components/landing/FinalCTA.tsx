import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Film, CheckCircle2, Play } from 'lucide-react';
import { Button } from '../common/Button';

interface FinalCTAProps {
  onOpenStudio: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onOpenStudio }) => {
  return (
    <section className="py-24 relative overflow-hidden bg-white">
      {/* Background Soft Purple Gradient Card */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="relative rounded-3xl bg-gradient-to-tr from-violet-900 via-purple-900 to-indigo-950 p-8 sm:p-16 text-center text-white overflow-hidden shadow-2xl">
          
          {/* Ambient Glows */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-violet-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

          {/* Floating Mini Video Frames */}
          <motion.div
            animate={{ y: [0, -10, 0], rotate: [-2, 1, -2] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden lg:flex absolute top-10 left-10 p-2.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 items-center gap-2 text-xs shadow-xl"
          >
            <div className="w-8 h-8 rounded-lg bg-violet-600 flex items-center justify-center">
              <Film className="w-4 h-4 text-white" />
            </div>
            <div className="text-left pr-2">
              <span className="font-bold text-white block">Kinetic 4K Reel</span>
              <span className="text-[10px] text-violet-200">Rendered in 2.1s</span>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0], rotate: [2, -1, 2] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="hidden lg:flex absolute bottom-10 right-10 p-2.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 items-center gap-2 text-xs shadow-xl"
          >
            <div className="w-8 h-8 rounded-lg bg-purple-600 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div className="text-left pr-2">
              <span className="font-bold text-white block">Autonomous B-Rolls</span>
              <span className="text-[10px] text-purple-200">100% Synced</span>
            </div>
          </motion.div>

          {/* Main Content */}
          <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
            
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-violet-200 mb-6">
              <Sparkles className="w-3.5 h-3.5 text-violet-300" />
              <span>Next-Gen Video Production Starts Here</span>
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Your Next Video <br className="hidden sm:inline" />
              Starts With an Idea.
            </h2>

            <p className="mt-6 text-base sm:text-xl text-violet-200/90 font-normal leading-relaxed max-w-2xl">
              Create, edit and transform videos with the power of AI. Join over 450,000 creators producing viral content 10x faster.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Button
                variant="primary"
                size="lg"
                glow
                onClick={onOpenStudio}
                icon={<Sparkles className="w-5 h-5" />}
                iconRight={<ArrowRight className="w-4 h-4" />}
                className="!bg-white !text-violet-950 hover:!bg-violet-50 shadow-2xl font-extrabold !border-white"
              >
                Start Creating for Free →
              </Button>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-violet-300">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-violet-400" /> Free Tier Available
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-violet-400" /> Instant Browser Rendering
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-violet-400" /> No Software Install
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
