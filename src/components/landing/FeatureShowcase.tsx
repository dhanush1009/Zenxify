import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Wand2, 
  Subtitles, 
  Sparkles, 
  Scissors, 
  Zap, 
  Layers, 
  CheckCircle2, 
  Play, 
  Flame, 
  Sliders, 
  ArrowRight,
  RefreshCw,
  MoveHorizontal
} from 'lucide-react';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';

interface FeatureShowcaseProps {
  onOpenStudio: () => void;
}

export const FeatureShowcase: React.FC<FeatureShowcaseProps> = ({ onOpenStudio }) => {
  // Feature 1: AI Command State
  const [activeCommand, setActiveCommand] = useState('Remove pauses, add cinematic music and generate subtitles');
  const [commandState, setCommandState] = useState<'idle' | 'executing' | 'done'>('done');

  // Feature 2: Subtitle Style State
  const [subtitleStyle, setSubtitleStyle] = useState<'hormozi' | 'minimal' | 'neon' | 'glow'>('hormozi');

  // Feature 4: Before / After Slider State (0 to 100)
  const [sliderPos, setSliderPos] = useState(50);
  const [isDraggingSlider, setIsDraggingSlider] = useState(false);

  const handleRunCommand = (cmd: string) => {
    setActiveCommand(cmd);
    setCommandState('executing');
    setTimeout(() => {
      setCommandState('done');
    }, 1400);
  };

  const handleSliderMove = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    const rect = target.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const newPos = Math.max(5, Math.min(95, ((clientX - rect.left) / rect.width) * 100));
    setSliderPos(newPos);
  };

  return (
    <section id="features" className="py-24 bg-surface-soft/50 space-y-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-28">
        
        {/* ========================================================
            FEATURE 1: AI Command Prompt Editing
        ======================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <Badge variant="violet" size="md">
              Zero-Friction Editing
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-surface-text">
              Edit Videos Using <br />
              <span className="text-gradient-purple-vivid">Simple Natural Commands</span>
            </h2>
            <p className="text-base text-surface-muted leading-relaxed">
              No need to manually split 500 clips, align keyframes, or hunt for background audio tracks. Simply instruct Zenxify AI like a seasoned Hollywood editor.
            </p>

            <div className="space-y-2 pt-2">
              <span className="text-xs font-bold uppercase tracking-wider text-surface-subtle">
                Try Example AI Prompts:
              </span>
              {[
                'Remove pauses, add cinematic music and generate subtitles.',
                'Cut this webinar into 3 high-impact Instagram Reels with emojis.',
                'Reframe subject to 9:16 vertical and apply studio soft lighting.'
              ].map((cmd) => (
                <button
                  key={cmd}
                  onClick={() => handleRunCommand(cmd)}
                  className={`w-full text-left p-3 rounded-xl text-xs font-semibold flex items-center justify-between border transition-all ${
                    activeCommand === cmd
                      ? 'bg-violet-50 text-violet-900 border-violet-300 shadow-sm'
                      : 'bg-white text-surface-text border-surface-border hover:border-violet-200'
                  }`}
                >
                  <span className="truncate pr-2">“{cmd}”</span>
                  <Wand2 className="w-3.5 h-3.5 text-violet-600 flex-shrink-0" />
                </button>
              ))}
            </div>

            <Button variant="primary" size="md" onClick={onOpenStudio} icon={<Sparkles className="w-4 h-4" />}>
              Try Live in Studio
            </Button>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-white border border-surface-border p-6 shadow-xl relative overflow-hidden">
              <div className="flex items-center justify-between pb-4 border-b border-surface-border mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-violet-600 text-white flex items-center justify-center">
                    <Wand2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-surface-text">Zenx AI Command Terminal</h4>
                    <p className="text-[10px] text-surface-subtle">Neural Pipeline Active</p>
                  </div>
                </div>
                <Badge variant={commandState === 'executing' ? 'amber' : 'emerald'} size="sm" dot>
                  {commandState === 'executing' ? 'Processing...' : 'Ready'}
                </Badge>
              </div>

              {/* Prompt Visualizer */}
              <div className="bg-surface-soft rounded-2xl p-4 border border-surface-border mb-4">
                <span className="text-[10px] font-mono uppercase text-surface-subtle block mb-1">
                  Active Instruction
                </span>
                <p className="text-sm font-semibold text-violet-950 font-mono">
                  &gt; “{activeCommand}”
                </p>
              </div>

              {/* Execution Progress */}
              <div className="space-y-3 bg-zinc-950 text-white rounded-2xl p-4 font-mono text-xs">
                <div className="flex items-center justify-between text-zinc-400 text-[11px]">
                  <span>Timeline Operations</span>
                  <span className="text-violet-400 font-bold">100% Synced</span>
                </div>
                <div className="space-y-1.5 text-[11px]">
                  <div className="flex items-center gap-2 text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Removed 18 silent pauses (-42.3s total)</span>
                  </div>
                  <div className="flex items-center gap-2 text-violet-300">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Added Lo-Fi Synth Track (LUFS -14dB normalized)</span>
                  </div>
                  <div className="flex items-center gap-2 text-amber-300">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Generated 128 synced word subtitle blocks</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================
            FEATURE 2: Smart Auto Subtitles & Kinetic Captions
        ======================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 lg:order-2 space-y-6">
            <Badge variant="violet" size="md">
              Viral Retention
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-surface-text">
              Smart Auto Subtitles & <br />
              <span className="text-gradient-purple-vivid">Kinetic Caption Styles</span>
            </h2>
            <p className="text-base text-surface-muted leading-relaxed">
              Captions boost video watch time by over 80%. Choose from curated viral typography templates with real-time word bounce, auto-highlighted keywords, and context emojis.
            </p>

            {/* Subtitle Style Switcher */}
            <div className="flex flex-wrap gap-2 pt-2">
              {[
                { id: 'hormozi', name: 'Hormozi Pop', bg: 'bg-amber-400 text-black' },
                { id: 'neon', name: 'Cyber Violet', bg: 'bg-violet-600 text-white' },
                { id: 'minimal', name: 'Clean Editorial', bg: 'bg-white text-black border' },
                { id: 'glow', name: 'Neon Glow', bg: 'bg-fuchsia-600 text-white' },
              ].map((style) => (
                <button
                  key={style.id}
                  onClick={() => setSubtitleStyle(style.id as any)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    subtitleStyle === style.id
                      ? 'bg-violet-600 text-white shadow-md shadow-violet-500/25 scale-105'
                      : 'bg-white text-surface-muted border border-surface-border hover:border-violet-300'
                  }`}
                >
                  {style.name}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-6 pt-2 text-xs font-semibold text-surface-text">
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-violet-600" /> 80+ Global Languages</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-violet-600" /> Auto-Emoji Injection</span>
            </div>
          </div>

          <div className="lg:col-span-6 lg:order-1">
            <div className="rounded-3xl bg-zinc-950 border border-white/10 p-6 shadow-2xl relative aspect-video flex flex-col items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
              
              {/* Center Caption Preview Display */}
              <div className="relative z-10 text-center px-4">
                <p className="text-zinc-400 text-xs uppercase tracking-widest font-mono mb-4">
                  Live Subtitle Rendering Preview
                </p>

                {subtitleStyle === 'hormozi' && (
                  <motion.div
                    key="hormozi"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="inline-block bg-yellow-400 text-black font-black uppercase text-xl sm:text-2xl px-5 py-2.5 rounded-2xl shadow-2xl border-4 border-black tracking-tight"
                  >
                    🚀 <span className="bg-black text-white px-2 py-0.5 rounded-lg mr-1.5">STOP</span> WASTING HOURS!
                  </motion.div>
                )}

                {subtitleStyle === 'neon' && (
                  <motion.div
                    key="neon"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="inline-block bg-violet-600/90 text-white font-extrabold text-xl sm:text-2xl px-6 py-3 rounded-2xl shadow-glow border border-violet-400 backdrop-blur-md"
                  >
                    ✨ <span className="text-violet-200 underline decoration-violet-300">Scale Your Output</span> 10x Faster
                  </motion.div>
                )}

                {subtitleStyle === 'minimal' && (
                  <motion.div
                    key="minimal"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="inline-block bg-white/90 text-zinc-900 font-bold text-lg sm:text-xl px-5 py-2 rounded-xl backdrop-blur-md shadow-lg"
                  >
                    “Intelligent editing for high-growth teams.”
                  </motion.div>
                )}

                {subtitleStyle === 'glow' && (
                  <motion.div
                    key="glow"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="inline-block bg-gradient-to-r from-fuchsia-600 to-purple-600 text-white font-black text-xl sm:text-2xl px-6 py-2.5 rounded-2xl shadow-2xl tracking-wide"
                  >
                    🔥 CRAZY ENGAGEMENT AHEAD
                  </motion.div>
                )}
              </div>

              {/* Bottom simulated playbar */}
              <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between text-[11px] font-mono text-zinc-400 z-10">
                <span className="flex items-center gap-1.5">
                  <Subtitles className="w-3.5 h-3.5 text-violet-400" />
                  Synced Whisper-v3
                </span>
                <span>Accuracy: 99.8%</span>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================
            FEATURE 3: AI Highlights Visualizer
        ======================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <Badge variant="violet" size="md">
              Viral Moment Detection
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-surface-text">
              AI Highlights: <br />
              <span className="text-gradient-purple-vivid">Identify Viral Peaks Instantly</span>
            </h2>
            <p className="text-base text-surface-muted leading-relaxed">
              Don't re-watch hour-long recordings. Zenxify scans vocal inflection, sentiment momentum, and keyword density to extract top-converting short clips automatically.
            </p>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-3.5 bg-white rounded-2xl border border-surface-border">
                <span className="text-2xl font-extrabold text-violet-600">89%</span>
                <p className="text-xs font-semibold text-surface-text mt-1">Average Retention Boost</p>
              </div>
              <div className="p-3.5 bg-white rounded-2xl border border-surface-border">
                <span className="text-2xl font-extrabold text-violet-600">&lt; 30s</span>
                <p className="text-xs font-semibold text-surface-text mt-1">Detection per Hour Video</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-white border border-surface-border p-6 shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-surface-text flex items-center gap-1.5">
                  <Flame className="w-4 h-4 text-violet-600" /> Heatmap Retention Analysis
                </span>
                <Badge variant="violet" size="sm">3 Viral Hooks Identified</Badge>
              </div>

              {/* Energy retention curve chart simulation */}
              <div className="h-28 bg-surface-soft rounded-2xl p-3 border border-surface-border flex items-end gap-1.5 relative overflow-hidden">
                {[20, 35, 60, 92, 98, 85, 40, 30, 75, 95, 88, 50, 45, 60, 90, 85, 30, 25, 40, 70].map((val, idx) => (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${val}%` }}
                      transition={{ duration: 0.8, delay: idx * 0.02 }}
                      className={`w-full rounded-t-md ${
                        val > 80 ? 'bg-gradient-to-t from-violet-600 to-purple-500' : 'bg-violet-200'
                      }`}
                    />
                  </div>
                ))}
              </div>

              {/* Identified Highlight Clips */}
              <div className="space-y-2">
                {[
                  { title: 'Hook #1: "The secret to 10M views"', score: '98% Viral Score', duration: '0:34' },
                  { title: 'Hook #2: "Why traditional editors fail"', score: '94% Viral Score', duration: '0:48' },
                ].map((hook) => (
                  <div key={hook.title} className="p-3 bg-violet-50/60 border border-violet-200/80 rounded-xl flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-surface-text">{hook.title}</p>
                      <span className="text-[10px] text-violet-700 font-medium">{hook.score} • {hook.duration}</span>
                    </div>
                    <Button variant="primary" size="sm" onClick={onOpenStudio} className="!py-1 !px-2.5 !text-[11px]">
                      Export Clip
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================
            FEATURE 4: Interactive Background Removal Comparison Slider
        ======================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <Badge variant="violet" size="md">
              1-Click Neural Masking
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-surface-text">
              Real-Time AI <br />
              <span className="text-gradient-purple-vivid">Background Removal</span>
            </h2>
            <p className="text-base text-surface-muted leading-relaxed">
              No green screen? No problem. Drag the comparison slider to test our edge-aware rotoscoping model that segments hair, fine details, and clothing in real-time.
            </p>

            <div className="p-4 bg-white rounded-2xl border border-surface-border shadow-sm flex items-center gap-3">
              <MoveHorizontal className="w-5 h-5 text-violet-600 flex-shrink-0 animate-pulse" />
              <p className="text-xs font-medium text-surface-text">
                <span className="font-bold text-violet-700">Drag or slide</span> across the preview to inspect segmentation accuracy.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            {/* Interactive Before & After Slider Container */}
            <div
              className="relative aspect-video rounded-3xl overflow-hidden border-2 border-surface-border shadow-2xl select-none cursor-ew-resize"
              onMouseMove={(e) => {
                if (e.buttons === 1 || isDraggingSlider) handleSliderMove(e);
              }}
              onMouseDown={() => setIsDraggingSlider(true)}
              onMouseUp={() => setIsDraggingSlider(false)}
              onTouchMove={handleSliderMove}
            >
              {/* "AFTER" (Clean AI Studio Violet Backdrop) */}
              <div className="absolute inset-0 bg-gradient-to-tr from-violet-950 via-purple-900 to-indigo-950 flex flex-col items-center justify-center p-6 text-center">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-violet-400 to-purple-300 flex items-center justify-center text-zinc-950 font-extrabold text-3xl shadow-glow mb-2">
                  AI
                </div>
                <h4 className="text-white font-extrabold text-lg">AI Studio Rotoscoped</h4>
                <p className="text-violet-200 text-xs">Clean Violet Studio Gradient • 0 Halo Artifacts</p>
                <div className="absolute top-4 right-4 bg-violet-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-md">
                  After AI Mask
                </div>
              </div>

              {/* "BEFORE" Layer (Clipped by slider position) */}
              <div
                className="absolute inset-y-0 left-0 overflow-hidden bg-zinc-800 flex flex-col items-center justify-center p-6 text-center"
                style={{ width: `${sliderPos}%` }}
              >
                <div className="absolute inset-0 bg-zinc-800 flex flex-col items-center justify-center p-6 text-center w-[600px] sm:w-[700px] left-0">
                  <div className="w-24 h-24 rounded-full bg-zinc-600 flex items-center justify-center text-zinc-300 font-extrabold text-3xl mb-2">
                    RAW
                  </div>
                  <h4 className="text-zinc-200 font-extrabold text-lg">Raw Cluttered Room</h4>
                  <p className="text-zinc-400 text-xs">Messy Lighting & Unwanted Background</p>
                  <div className="absolute top-4 left-4 bg-zinc-900/90 text-white px-3 py-1 rounded-full text-xs font-bold border border-white/10">
                    Original Raw
                  </div>
                </div>
              </div>

              {/* Slider Divider Bar & Handle */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-white shadow-2xl z-30 pointer-events-none"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -left-4 w-9 h-9 rounded-full bg-white text-violet-700 shadow-xl border-2 border-violet-600 flex items-center justify-center">
                  <MoveHorizontal className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
