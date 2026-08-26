import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { UploadCloud, Wand2, Download, ArrowRight, CheckCircle2, Sparkles, Film, Cpu } from 'lucide-react';
import { Badge } from '../common/Badge';

const STEPS = [
  {
    step: '01',
    title: 'Upload or Describe',
    description: 'Upload raw video clips, drop a voice memo, or describe your concept in plain English with an AI prompt.',
    icon: UploadCloud,
    highlights: ['Multi-format ingest (MP4, MOV, WAV, JPG)', 'One-sentence script generation', 'Cloud direct import'],
    accentColor: 'from-violet-500 to-purple-500',
  },
  {
    step: '02',
    title: 'Let AI Create & Assemble',
    description: 'Our neural engine cuts dead air, matches B-rolls, aligns background music, and syncs kinetic subtitles.',
    icon: Wand2,
    highlights: ['Autocut 90% dead air in 1.4s', 'Dynamic camera pan & zoom', 'Beat-synced transitions'],
    accentColor: 'from-purple-500 to-violet-600',
  },
  {
    step: '03',
    title: 'Fine-Tune & 4K Export',
    description: 'Polish in the interactive timeline, tweak fonts, switch aspect ratios (16:9, 9:16), and export in uncompressed 4K.',
    icon: Download,
    highlights: ['Multi-platform 1-click presets', 'ProRes & MP4 H.265 outputs', 'Collaborative share link'],
    accentColor: 'from-violet-600 to-indigo-600',
  },
];

export const HowItWorks: React.FC = () => {
  const [activeStep, setActiveStep] = useState(1);

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[350px] bg-violet-100/40 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <Badge variant="violet" size="md" className="mb-3">
            Effortless Workflow
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-surface-text">
            From Thought to Masterpiece in <span className="text-gradient-purple-vivid">3 Simple Steps</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-surface-muted">
            Eliminate 90% of tedious editing friction. An automated intelligent pipeline designed for speed and studio polish.
          </p>
        </div>

        {/* Connected Visual Flow */}
        <div className="relative">
          
          {/* Animated Connecting SVG Flow Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-10 right-10 -translate-y-16 pointer-events-none z-0">
            <svg className="w-full h-12" preserveAspectRatio="none" viewBox="0 0 1000 40" fill="none">
              <path
                d="M 100 20 Q 300 -10, 500 20 T 900 20"
                stroke="#E9E5F2"
                strokeWidth="3"
                strokeDasharray="8 8"
              />
              <motion.path
                d="M 100 20 Q 300 -10, 500 20 T 900 20"
                stroke="#8B5CF6"
                strokeWidth="3"
                initial={{ pathOffset: 0 }}
                animate={{ pathOffset: 1 }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                strokeDasharray="16 24"
              />
            </svg>
          </div>

          {/* Step Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
            {STEPS.map((item, idx) => {
              const isSelected = activeStep === idx;
              return (
                <motion.div
                  key={item.step}
                  onClick={() => setActiveStep(idx)}
                  whileHover={{ y: -6 }}
                  className={`rounded-3xl p-8 border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-white border-violet-400 shadow-xl shadow-violet-500/10 ring-2 ring-violet-100'
                      : 'bg-white/80 border-surface-border hover:border-violet-300 shadow-card hover:shadow-card-hover'
                  }`}
                >
                  <div>
                    {/* Step badge and icon */}
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-3xl font-extrabold font-mono text-violet-600">
                        {item.step}
                      </span>
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${item.accentColor} text-white flex items-center justify-center shadow-md shadow-violet-500/20`}>
                        <item.icon className="w-7 h-7" />
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-surface-text mb-3">
                      {item.title}
                    </h3>
                    <p className="text-sm text-surface-muted leading-relaxed mb-6">
                      {item.description}
                    </p>
                  </div>

                  {/* Highlights list */}
                  <div className="pt-5 border-t border-surface-border/70 space-y-2.5">
                    {item.highlights.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-2 text-xs font-medium text-surface-text">
                        <CheckCircle2 className="w-3.5 h-3.5 text-violet-600 flex-shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
