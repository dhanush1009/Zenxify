import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, 
  Clock, 
  Sparkles, 
  ArrowRight, 
  Rocket, 
  Headphones, 
  ShoppingBag, 
  UserCheck, 
  Flame, 
  Tv, 
  BookOpen, 
  Share2,
  Filter
} from 'lucide-react';
import { TEMPLATES_DATA, TEMPLATE_CATEGORIES } from '../../data/templatesData';
import { Template } from '../../types';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';

interface TemplateGalleryProps {
  onSelectTemplate: (tpl: Template) => void;
}

export const TemplateGallery: React.FC<TemplateGalleryProps> = ({ onSelectTemplate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Templates');
  const [hoveredTpl, setHoveredTpl] = useState<string | null>(null);

  const filteredTemplates = selectedCategory === 'All Templates'
    ? TEMPLATES_DATA
    : TEMPLATES_DATA.filter((t) => t.category === selectedCategory);

  const getTemplateIcon = (iconName: string) => {
    switch (iconName) {
      case 'Rocket': return <Rocket className="w-6 h-6" />;
      case 'Headphones': return <Headphones className="w-6 h-6" />;
      case 'ShoppingBag': return <ShoppingBag className="w-6 h-6" />;
      case 'UserCheck': return <UserCheck className="w-6 h-6" />;
      case 'Flame': return <Flame className="w-6 h-6" />;
      case 'Tv': return <Tv className="w-6 h-6" />;
      case 'BookOpen': return <BookOpen className="w-6 h-6" />;
      default: return <Share2 className="w-6 h-6" />;
    }
  };

  return (
    <section id="templates" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <Badge variant="violet" size="md" className="mb-3">
              Production-Ready Blueprints
            </Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-surface-text">
              Start With an Idea. <br className="hidden sm:inline" />
              <span className="text-gradient-purple-vivid">Finish With a Video.</span>
            </h2>
            <p className="mt-3 text-base text-surface-muted max-w-xl">
              Jumpstart production with battle-tested layouts designed by top creators. Fully customizable in the AI Studio with one click.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Badge variant="subtle" size="md">
              {TEMPLATES_DATA.length}+ Premium Templates
            </Badge>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {TEMPLATE_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                  isSelected
                    ? 'bg-violet-600 text-white shadow-md shadow-violet-500/25 scale-105'
                    : 'bg-surface-soft hover:bg-violet-50 text-surface-muted hover:text-violet-900 border border-surface-border'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Horizontal & Responsive Grid Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredTemplates.map((tpl) => {
              const isHovered = hoveredTpl === tpl.id;
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  key={tpl.id}
                  onMouseEnter={() => setHoveredTpl(tpl.id)}
                  onMouseLeave={() => setHoveredTpl(null)}
                  className="rounded-3xl bg-white border border-surface-border overflow-hidden shadow-card hover:shadow-card-hover hover:border-violet-300 transition-all duration-300 flex flex-col group"
                >
                  {/* Thumbnail / Video Preview Canvas */}
                  <div className={`relative aspect-video bg-gradient-to-tr ${tpl.gradientBg} p-4 flex flex-col justify-between overflow-hidden`}>
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                    
                    {/* Top labels */}
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="bg-black/60 backdrop-blur-md px-2 py-0.5 rounded text-[10px] font-mono text-white/90">
                        {tpl.aspectRatio}
                      </span>
                      <span className="flex items-center gap-1 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded text-[10px] font-mono text-white/90">
                        <Clock className="w-3 h-3 text-violet-400" />
                        {tpl.duration}
                      </span>
                    </div>

                    {/* Center Animated Icon Preview */}
                    <div className="relative z-10 flex flex-col items-center justify-center text-center my-auto">
                      <motion.div
                        animate={{ scale: isHovered ? 1.15 : 1 }}
                        className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white flex items-center justify-center shadow-lg group-hover:bg-violet-600 transition-colors"
                      >
                        {getTemplateIcon(tpl.thumbnailPlaceholder.icon)}
                      </motion.div>
                      <p className="text-white text-xs font-bold mt-2 tracking-wide drop-shadow">
                        {tpl.thumbnailPlaceholder.caption}
                      </p>
                    </div>

                    {/* Bottom hover trigger */}
                    <div className="relative z-10 flex items-center justify-between text-[10px] text-violet-200">
                      <span>{tpl.views}</span>
                      <span className="flex items-center gap-1 text-white font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                        <Play className="w-3 h-3 fill-white" /> Quick Preview
                      </span>
                    </div>
                  </div>

                  {/* Card Content Details */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap gap-1.5 mb-2.5">
                        {tpl.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 bg-violet-50 text-violet-700 text-[10px] font-semibold rounded-md"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <h3 className="text-base font-bold text-surface-text group-hover:text-violet-700 transition-colors">
                        {tpl.title}
                      </h3>
                    </div>

                    <div className="pt-4 mt-4 border-t border-surface-border flex items-center justify-between">
                      <span className="text-xs font-medium text-surface-muted">
                        Category: <strong className="text-surface-text font-semibold">{tpl.category}</strong>
                      </span>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => onSelectTemplate(tpl)}
                        className="!py-1 !px-2.5 !text-xs group-hover:bg-violet-600 group-hover:text-white transition-colors"
                      >
                        Use in Studio ↗
                      </Button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};
