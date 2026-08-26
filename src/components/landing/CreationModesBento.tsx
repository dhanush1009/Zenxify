import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  Film, 
  Image as ImageIcon, 
  UserCheck, 
  Subtitles, 
  Mic, 
  ArrowRight, 
  Check, 
  Wand2, 
  Play, 
  Layers,
  Sparkle
} from 'lucide-react';
import { CREATION_MODES } from '../../data/creationModes';
import { Badge } from '../common/Badge';

interface CreationModesBentoProps {
  onOpenStudio: () => void;
}

export const CreationModesBento: React.FC<CreationModesBentoProps> = ({ onOpenStudio }) => {
  const [activeCard, setActiveCard] = useState<string | null>(null);

  const getIcon = (name: string) => {
    switch (name) {
      case 'Sparkles':
        return <Sparkles className="w-5 h-5" />;
      case 'Film':
        return <Film className="w-5 h-5" />;
      case 'Image':
        return <ImageIcon className="w-5 h-5" />;
      case 'UserCheck':
        return <UserCheck className="w-5 h-5" />;
      case 'Subtitles':
        return <Subtitles className="w-5 h-5" />;
      case 'Mic':
        return <Mic className="w-5 h-5" />;
      default:
        return <Sparkle className="w-5 h-5" />;
    }
  };

  return (
    <section id="creation-modes" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="violet" size="md" className="mb-3">
            Neural Creation Engine
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-surface-text">
            One AI. <span className="text-gradient-purple-vivid">Infinite Ways to Create.</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-surface-muted">
            From zero to viral in seconds. Pick your modality, generate production-grade video assets, and let autonomous algorithms handle the heavy lifting.
          </p>
        </div>

        {/* Asymmetrical Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          {CREATION_MODES.map((mode, idx) => {
            const isHovered = activeCard === mode.id;

            return (
              <motion.div
                key={mode.id}
                onMouseEnter={() => setActiveCard(mode.id)}
                onMouseLeave={() => setActiveCard(null)}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.25 }}
                className={`relative rounded-3xl bg-white border border-surface-border p-6 sm:p-8 flex flex-col justify-between overflow-hidden shadow-card transition-all duration-300 ${
                  mode.colSpan || 'lg:col-span-4'
                } hover:border-violet-300 hover:shadow-card-hover group`}
              >
                {/* Background Subtle Gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${mode.gradient} opacity-40 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
                />

                {/* Top Row: Icon + Badge */}
                <div className="relative z-10 flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-violet-100 text-violet-700 flex items-center justify-center shadow-sm group-hover:bg-violet-600 group-hover:text-white transition-colors duration-300">
                    {getIcon(mode.iconName)}
                  </div>
                  {mode.badge && (
                    <Badge variant="violet" size="sm">
                      {mode.badge}
                    </Badge>
                  )}
                </div>

                {/* Content Details */}
                <div className="relative z-10 mb-6">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-violet-600">
                    {mode.subtitle}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-surface-text mt-1 group-hover:text-violet-900 transition-colors">
                    {mode.title}
                  </h3>
                  <p className="text-sm text-surface-muted mt-2 leading-relaxed">
                    {mode.description}
                  </p>
                </div>

                {/* Mini Interactive Preview Snippet */}
                <div className="relative z-10 mt-auto pt-4 border-t border-surface-border/60">
                  <div className="bg-surface-soft/90 rounded-xl p-3 border border-surface-border flex items-center justify-between mb-4">
                    <div className="flex flex-col text-left">
                      <span className="text-xs font-semibold text-surface-text truncate max-w-[200px] sm:max-w-[280px]">
                        {mode.demoPreview.title}
                      </span>
                      <span className="text-[10px] text-violet-600 font-mono mt-0.5">
                        {mode.demoPreview.metrics}
                      </span>
                    </div>
                    <button
                      onClick={onOpenStudio}
                      className="p-1.5 rounded-lg bg-white border border-surface-border text-violet-600 hover:bg-violet-50 transition-colors shadow-sm"
                      title="Launch in Studio"
                    >
                      <Play className="w-3.5 h-3.5 fill-violet-600" />
                    </button>
                  </div>

                  <button
                    onClick={onOpenStudio}
                    className="w-full flex items-center justify-between text-xs font-bold text-surface-text group-hover:text-violet-700 transition-colors"
                  >
                    <span>Launch {mode.title} Engine</span>
                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                {/* Subtle soft purple hover glow at bottom */}
                <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-48 h-20 bg-violet-400/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
