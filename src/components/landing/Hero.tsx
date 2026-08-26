import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  Play, 
  Pause, 
  ArrowRight, 
  Volume2, 
  Layers, 
  Wand2, 
  Sliders, 
  CheckCircle2, 
  Zap,
  Film,
  MessageSquareQuote,
  RefreshCw,
  Cpu
} from 'lucide-react';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';

interface HeroProps {
  onOpenStudio: () => void;
}

const SAMPLE_HERO_PROMPTS = [
  'Turn this 20-min raw podcast into 4 viral reels with animated subtitles',
  'Generate 4K cinematic product commercial with luxury ambient lighting',
  'Auto-remove background pauses and upscale voiceover to studio master',
  'Create photoreal AI presenter explaining Q3 growth metrics',
];

export const Hero: React.FC<HeroProps> = ({ onOpenStudio }) => {
  const [promptIndex, setPromptIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(38);
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeLayer, setActiveLayer] = useState<'video' | 'subtitles' | 'audio'>('video');
  const [customPrompt, setCustomPrompt] = useState(SAMPLE_HERO_PROMPTS[0]);

  // Rotate sample prompts
  useEffect(() => {
    const interval = setInterval(() => {
      setPromptIndex((prev) => {
        const next = (prev + 1) % SAMPLE_HERO_PROMPTS.length;
        setCustomPrompt(SAMPLE_HERO_PROMPTS[next]);
        return next;
      });
    }, 6500);
    return () => clearInterval(interval);
  }, []);

  // Simulate video playback progress
  useEffect(() => {
    let timer: any;
    if (isPlaying) {
      timer = setInterval(() => {
        setProgress((prev) => (prev >= 100 ? 0 : prev + 0.8));
      }, 100);
    }
    return () => clearInterval(timer);
  }, [isPlaying]);

  const handlePromptGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
    }, 1800);
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-radial-violet">
      {/* Ambient background particles & violet glowing orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-tr from-violet-400/20 via-purple-300/15 to-transparent rounded-full blur-3xl pointer-events-none -z-10 animate-pulse-slow" />
      <div className="absolute top-1/3 right-10 w-72 h-72 bg-violet-200/30 rounded-full blur-2xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-purple-100/40 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Bold Headline & Value Proposition */}
          <div className="lg:col-span-6 flex flex-col items-start text-left z-10">
            {/* Top Pill */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-50/90 border border-violet-200/80 shadow-sm mb-6"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-600"></span>
              </span>
              <span className="text-xs font-semibold text-violet-800">
                Zenxify Engine 4.0 Neural Video Architecture
              </span>
              <Sparkles className="w-3.5 h-3.5 text-violet-600 ml-1" />
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-surface-text leading-[1.08]"
            >
              Create Videos.{' '}
              <span className="text-gradient-purple-vivid">Edit Smarter.</span>{' '}
              <br className="hidden sm:inline" />
              Powered by AI.
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 text-lg sm:text-xl text-surface-muted max-w-xl font-normal leading-relaxed"
            >
              Turn your ideas, scripts, images and raw footage into professional videos in minutes. One powerful AI workspace for everything video.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center gap-4 w-full sm:w-auto"
            >
              <Button
                variant="primary"
                size="lg"
                glow
                onClick={onOpenStudio}
                icon={<Sparkles className="w-5 h-5" />}
                iconRight={<ArrowRight className="w-4 h-4" />}
                className="w-full sm:w-auto shadow-violet-500/30"
              >
                Start Creating Free
              </Button>
              <Button
                variant="glass"
                size="lg"
                onClick={onOpenStudio}
                icon={<Play className="w-4 h-4 text-violet-600 fill-violet-600" />}
                className="w-full sm:w-auto"
              >
                Watch Studio Demo
              </Button>
            </motion.div>

            {/* Micro Feature Proof */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-8 pt-6 border-t border-surface-border/80 flex flex-wrap items-center gap-6 text-xs text-surface-muted"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-violet-600" />
                <span className="font-medium text-surface-text">No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-violet-600" />
                <span className="font-medium text-surface-text">4K 60fps export</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-violet-600" />
                <span className="font-medium text-surface-text">80+ AI voices & avatars</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Interactive Floating AI Video Editor Preview */}
          <div className="lg:col-span-6 relative">
            
            {/* Floating Badges */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-6 -left-6 z-20 hidden sm:flex items-center gap-2.5 bg-white/95 border border-violet-200/90 rounded-2xl p-3 shadow-float backdrop-blur-md"
            >
              <div className="w-8 h-8 rounded-xl bg-violet-600 text-white flex items-center justify-center shadow-sm">
                <Zap className="w-4 h-4" />
              </div>
              <div className="text-left pr-2">
                <p className="text-[11px] uppercase tracking-wider font-bold text-violet-700">AI Fast-Cut</p>
                <p className="text-xs font-semibold text-surface-text">Cut 14 mins dead air in 1.2s</p>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -bottom-6 -right-4 z-20 hidden sm:flex items-center gap-2.5 bg-white/95 border border-violet-200/90 rounded-2xl p-3 shadow-float backdrop-blur-md"
            >
              <div className="w-8 h-8 rounded-xl bg-purple-600 text-white flex items-center justify-center shadow-sm">
                <Cpu className="w-4 h-4" />
              </div>
              <div className="text-left pr-2">
                <p className="text-[11px] uppercase tracking-wider font-bold text-purple-700">Whisper Captions</p>
                <p className="text-xs font-semibold text-surface-text">99.4% Word-Sync Accuracy</p>
              </div>
            </motion.div>

            {/* Miniature Editor Window */}
            <div className="relative rounded-3xl bg-white border border-surface-border shadow-2xl shadow-violet-500/10 overflow-hidden">
              
              {/* Window Header */}
              <div className="bg-surface-soft px-4 py-3 border-b border-surface-border flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="text-xs font-semibold text-surface-muted ml-2">
                    Project: <span className="text-surface-text font-medium">Cyber_Reel_AI_Master.mp4</span>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="violet" size="sm" dot>AI Engine Active</Badge>
                  <button
                    onClick={onOpenStudio}
                    className="text-[11px] font-semibold text-violet-700 hover:text-violet-900 bg-violet-50 hover:bg-violet-100 px-2.5 py-1 rounded-md border border-violet-200"
                  >
                    Expand Studio ↗
                  </button>
                </div>
              </div>

              {/* Editor Workspace Canvas */}
              <div className="p-4 bg-slate-950 relative overflow-hidden flex flex-col items-center justify-center min-h-[280px] sm:min-h-[320px]">
                
                {/* Simulated High-Res Video Frame */}
                <div className="relative w-full h-full rounded-xl overflow-hidden aspect-video bg-gradient-to-tr from-slate-900 via-indigo-950 to-purple-950 flex items-center justify-center border border-white/10 group">
                  
                  {/* Visual Scene Simulation */}
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-violet-600/30 via-transparent to-transparent" />
                  
                  {/* Dynamic Scene Content */}
                  <div className="relative z-10 flex flex-col items-center text-center px-4">
                    <motion.div
                      animate={{ scale: isPlaying ? [1, 1.05, 1] : 1 }}
                      transition={{ duration: 4, repeat: Infinity }}
                      className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-violet-600 to-purple-500 flex items-center justify-center text-white shadow-glow mb-3"
                    >
                      <Sparkles className="w-8 h-8 animate-pulse" />
                    </motion.div>
                    <p className="text-white font-bold text-sm sm:text-base tracking-wide">
                      AI Synthesized Scene 01: Next-Gen Future
                    </p>
                    <p className="text-violet-300 text-xs mt-0.5">
                      4K HDR • 60 FPS • Real-time Neural Render
                    </p>
                  </div>

                  {/* Animated Word Subtitles on Video */}
                  <div className="absolute bottom-4 left-0 right-0 px-4 text-center z-10">
                    <span className="inline-block bg-black/75 backdrop-blur-md px-3 py-1.5 rounded-lg border border-violet-500/40 text-xs sm:text-sm font-extrabold text-white shadow-lg">
                      <span className="text-violet-400 animate-pulse">“Create videos</span> 10x faster with AI” ✨
                    </span>
                  </div>

                  {/* Floating AI Generation Glow Effect */}
                  <AnimatePresence>
                    {isGenerating && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-violet-600/25 backdrop-blur-sm flex items-center justify-center z-30"
                      >
                        <div className="flex flex-col items-center gap-2 text-white bg-black/80 px-4 py-2.5 rounded-xl border border-violet-400/50 shadow-2xl">
                          <RefreshCw className="w-5 h-5 text-violet-400 animate-spin" />
                          <span className="text-xs font-semibold">Applying Neural Transform...</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Overlay Canvas Controls */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 z-20">
                    <span className="px-2 py-0.5 rounded bg-black/60 backdrop-blur-sm text-[10px] font-mono text-violet-300 border border-white/10">
                      00:0{Math.floor(progress / 10)}:{Math.floor((progress % 10) * 6)} / 00:30:00
                    </span>
                  </div>

                  <div className="absolute top-3 right-3 flex items-center gap-2 z-20">
                    <button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="p-1.5 rounded-lg bg-black/60 hover:bg-black/80 text-white backdrop-blur-sm border border-white/10"
                    >
                      {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-white" />}
                    </button>
                    <button className="p-1.5 rounded-lg bg-black/60 hover:bg-black/80 text-white backdrop-blur-sm border border-white/10">
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Interactive AI Prompt Box */}
              <div className="p-3.5 bg-surface-soft border-t border-surface-border">
                <div className="flex items-center gap-2 bg-white rounded-xl p-1.5 border border-surface-border shadow-sm focus-within:border-violet-400 focus-within:ring-2 focus-within:ring-violet-100 transition-all">
                  <div className="p-1.5 rounded-lg bg-violet-50 text-violet-600">
                    <Wand2 className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    value={customPrompt}
                    onChange={(e) => setCustomPrompt(e.target.value)}
                    placeholder="Ask AI: e.g., 'Trim dead air and add karaoke subtitles'..."
                    className="w-full text-xs bg-transparent border-none outline-none text-surface-text placeholder:text-surface-subtle font-medium"
                  />
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={handlePromptGenerate}
                    className="!py-1 !px-3 !text-xs whitespace-nowrap"
                  >
                    {isGenerating ? 'Synthesizing...' : 'Generate Edit'}
                  </Button>
                </div>
              </div>

              {/* Multi-Track Mini Timeline */}
              <div className="p-3 bg-white border-t border-surface-border space-y-2">
                <div className="flex items-center justify-between text-[11px] font-semibold text-surface-muted px-1">
                  <span className="flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-violet-600" /> Multi-Layer AI Timeline
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setActiveLayer('video')}
                      className={`px-2 py-0.5 rounded text-[10px] ${
                        activeLayer === 'video' ? 'bg-violet-100 text-violet-800 font-bold' : 'text-surface-muted'
                      }`}
                    >
                      Video
                    </button>
                    <button
                      onClick={() => setActiveLayer('subtitles')}
                      className={`px-2 py-0.5 rounded text-[10px] ${
                        activeLayer === 'subtitles' ? 'bg-amber-100 text-amber-800 font-bold' : 'text-surface-muted'
                      }`}
                    >
                      Subtitles
                    </button>
                    <button
                      onClick={() => setActiveLayer('audio')}
                      className={`px-2 py-0.5 rounded text-[10px] ${
                        activeLayer === 'audio' ? 'bg-purple-100 text-purple-800 font-bold' : 'text-surface-muted'
                      }`}
                    >
                      Audio
                    </button>
                  </div>
                </div>

                {/* Scrubber track with playhead */}
                <div 
                  className="relative h-14 bg-surface-soft rounded-xl border border-surface-border p-1.5 flex flex-col justify-between cursor-pointer overflow-hidden"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const clickX = e.clientX - rect.left;
                    setProgress((clickX / rect.width) * 100);
                  }}
                >
                  {/* Playhead vertical line */}
                  <div
                    className="absolute top-0 bottom-0 w-0.5 bg-violet-600 z-20 pointer-events-none transition-all duration-100"
                    style={{ left: `${progress}%` }}
                  >
                    <div className="w-2.5 h-2.5 bg-violet-600 rounded-full -ml-1 -mt-0.5 shadow-sm" />
                  </div>

                  {/* Track 1: Video clip blocks */}
                  <div className="grid grid-cols-12 gap-1 h-5 relative z-10">
                    <div className="col-span-5 bg-violet-600 text-white rounded text-[9px] font-bold flex items-center px-2 truncate shadow-sm">
                      🎬 Scene_01_Intro.mp4
                    </div>
                    <div className="col-span-4 bg-violet-500 text-white rounded text-[9px] font-bold flex items-center px-2 truncate shadow-sm">
                      ✨ AI_B-Roll_Tokyo.mp4
                    </div>
                    <div className="col-span-3 bg-violet-700 text-white rounded text-[9px] font-bold flex items-center px-2 truncate shadow-sm">
                      🎯 Outro_CTA.mp4
                    </div>
                  </div>

                  {/* Track 2: Subtitles & Audio Waveform */}
                  <div className="flex items-center gap-1 h-5 relative z-10">
                    <div className="w-2/3 bg-amber-100 border border-amber-300/80 rounded text-[9px] font-bold text-amber-900 px-2 flex items-center gap-1 truncate">
                      <MessageSquareQuote className="w-2.5 h-2.5 text-amber-700" />
                      Captions: “Create videos 10x faster...”
                    </div>
                    <div className="w-1/3 bg-purple-100 border border-purple-300/80 rounded text-[9px] font-bold text-purple-900 px-2 flex items-center gap-1 truncate">
                      <Volume2 className="w-2.5 h-2.5 text-purple-700" />
                      Lo-Fi Synth
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
