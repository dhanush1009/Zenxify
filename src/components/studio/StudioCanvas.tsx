import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Maximize2, 
  Sparkles, 
  RotateCcw, 
  Sliders, 
  Eye, 
  Grid,
  Zap
} from 'lucide-react';
import { VideoClip } from '../../types';

interface StudioCanvasProps {
  aspectRatio: '16:9' | '9:16' | '1:1';
  isPlaying: boolean;
  onTogglePlay: () => void;
  currentTime: number; // in seconds
  totalDuration: number;
  activeClips: VideoClip[];
  isMuted: boolean;
  onToggleMute: () => void;
  bgRemoved: boolean;
  eyeContactEnabled: boolean;
}

export const StudioCanvas: React.FC<StudioCanvasProps> = ({
  aspectRatio,
  isPlaying,
  onTogglePlay,
  currentTime,
  totalDuration,
  activeClips,
  isMuted,
  onToggleMute,
  bgRemoved,
  eyeContactEnabled,
}) => {
  // Determine current active subtitle text
  const currentSubtitleClip = activeClips.find(
    (c) => c.type === 'subtitle' && currentTime >= c.startTime && currentTime <= (c.startTime + c.duration)
  );

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = Math.floor(secs % 60);
    const ms = Math.floor((secs % 1) * 100);
    return `00:${mins.toString().padStart(2, '0')}:${remainingSecs.toString().padStart(2, '0')}.${ms.toString().padStart(2, '0')}`;
  };

  const getAspectClass = () => {
    switch (aspectRatio) {
      case '9:16':
        return 'w-[280px] sm:w-[320px] aspect-[9/16]';
      case '1:1':
        return 'w-[360px] sm:w-[420px] aspect-square';
      case '16:9':
      default:
        return 'w-full max-w-3xl aspect-video';
    }
  };

  return (
    <div className="flex-1 bg-zinc-950 flex flex-col items-center justify-center p-4 relative overflow-hidden select-none">
      
      {/* Background Studio Grid & Ambient Lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-violet-900/15 via-transparent to-black pointer-events-none" />
      
      {/* Canvas Viewport Frame */}
      <div className={`relative ${getAspectClass()} rounded-2xl overflow-hidden shadow-2xl border border-white/10 transition-all duration-300 flex items-center justify-center bg-zinc-900`}>
        
        {/* Dynamic Scene Background (Reacts to AI Background Removal toggle) */}
        {bgRemoved ? (
          <div className="absolute inset-0 bg-gradient-to-tr from-violet-950 via-purple-900 to-indigo-950 flex items-center justify-center transition-all duration-500">
            <div className="absolute top-4 left-4 bg-violet-600/90 text-white text-[10px] font-bold px-2 py-0.5 rounded-full backdrop-blur-md shadow-md">
              ✨ AI Clean Violet Backdrop Active
            </div>
          </div>
        ) : (
          <div className="absolute inset-0 bg-gradient-to-tr from-slate-900 via-indigo-950 to-zinc-900 flex items-center justify-center">
            {/* Ambient Scene Light */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-violet-600/25 via-transparent to-transparent" />
          </div>
        )}

        {/* Center Simulated Subject / Render */}
        <div className="relative z-10 flex flex-col items-center text-center p-6">
          <motion.div
            animate={{ scale: isPlaying ? [1, 1.03, 1] : 1 }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-violet-600 to-purple-500 flex items-center justify-center text-white shadow-glow mb-4"
          >
            <Sparkles className="w-10 h-10 animate-pulse" />
          </motion.div>

          <h3 className="text-white font-extrabold text-lg sm:text-xl drop-shadow-md">
            Zenxify Neural Canvas
          </h3>
          <p className="text-violet-200/90 text-xs mt-1">
            4K 60FPS • Neural Mesh Realtime Render
          </p>

          {/* AI Enhancements Status Badges */}
          <div className="flex items-center gap-2 mt-3">
            {eyeContactEnabled && (
              <span className="bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                <Eye className="w-3 h-3" /> AI Eye Contact: Fixed
              </span>
            )}
            {bgRemoved && (
              <span className="bg-violet-500/20 border border-violet-400/40 text-violet-300 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> Zero Green Screen
              </span>
            )}
          </div>
        </div>

        {/* Live Subtitle Overlay */}
        <AnimatePresence>
          {currentSubtitleClip && (
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="absolute bottom-8 left-4 right-4 text-center z-20"
            >
              <span className="inline-block bg-black/85 backdrop-blur-md px-4 py-2 rounded-xl border border-violet-400/50 text-xs sm:text-sm font-black text-white shadow-2xl tracking-wide">
                🔥 <span className="text-amber-400 font-extrabold">{currentSubtitleClip.text || currentSubtitleClip.title}</span>
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Canvas Overlay Quick Controls (Top Bar) */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-20">
          <span className="bg-black/70 backdrop-blur-md px-2.5 py-1 rounded-md text-[11px] font-mono text-white/90 border border-white/10">
            {formatTime(currentTime)} / {formatTime(totalDuration)}
          </span>

          <div className="flex items-center gap-1.5">
            <button
              onClick={onToggleMute}
              className="p-1.5 rounded-lg bg-black/70 hover:bg-black/90 text-white backdrop-blur-md border border-white/10 transition-colors"
              title={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5 text-red-400" /> : <Volume2 className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={onTogglePlay}
              className="p-1.5 rounded-lg bg-violet-600 hover:bg-violet-700 text-white shadow-md transition-colors"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-white" />}
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};
