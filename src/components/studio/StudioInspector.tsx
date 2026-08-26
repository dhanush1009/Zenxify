import React from 'react';
import { 
  Sliders, 
  Sparkles, 
  Eye, 
  Volume2, 
  Layers, 
  Maximize2, 
  Clock, 
  Zap,
  Check,
  ShieldCheck
} from 'lucide-react';
import { VideoClip } from '../../types';
import { Badge } from '../common/Badge';

interface StudioInspectorProps {
  selectedClip: VideoClip | null;
  bgRemoved: boolean;
  onToggleBgRemoved: () => void;
  eyeContact: boolean;
  onToggleEyeContact: () => void;
  opacity: number;
  onOpacityChange: (val: number) => void;
  scale: number;
  onScaleChange: (val: number) => void;
  speed: number;
  onSpeedChange: (val: number) => void;
}

export const StudioInspector: React.FC<StudioInspectorProps> = ({
  selectedClip,
  bgRemoved,
  onToggleBgRemoved,
  eyeContact,
  onToggleEyeContact,
  opacity,
  onOpacityChange,
  scale,
  onScaleChange,
  speed,
  onSpeedChange,
}) => {
  return (
    <div className="w-72 bg-white border-l border-surface-border p-4 flex flex-col justify-between overflow-y-auto select-none flex-shrink-0 z-20">
      
      <div className="space-y-5">
        
        {/* Inspector Header */}
        <div className="flex items-center justify-between pb-3 border-b border-surface-border">
          <div className="flex items-center gap-2">
            <Sliders className="w-4 h-4 text-violet-600" />
            <h3 className="text-xs font-bold text-surface-text">Inspector</h3>
          </div>
          <Badge variant={selectedClip ? 'violet' : 'subtle'} size="sm">
            {selectedClip ? selectedClip.type.toUpperCase() : 'CANVAS'}
          </Badge>
        </div>

        {/* Selected Layer Info */}
        <div className="bg-surface-soft p-3 rounded-2xl border border-surface-border">
          <span className="text-[10px] font-mono text-surface-subtle uppercase block mb-0.5">
            Active Selection
          </span>
          <p className="text-xs font-bold text-surface-text truncate">
            {selectedClip ? selectedClip.title : 'Global Canvas Master'}
          </p>
          {selectedClip && (
            <p className="text-[10px] text-surface-muted mt-0.5">
              Duration: {selectedClip.duration}s • Track {selectedClip.trackIndex}
            </p>
          )}
        </div>

        {/* Neural AI Enhancements */}
        <div className="space-y-2.5">
          <span className="text-[10px] font-bold uppercase tracking-wider text-surface-subtle block">
            AI Neural Modifiers
          </span>

          {/* Toggle 1: Background Removal */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-violet-50/60 border border-violet-200/80">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-violet-600" />
              <div>
                <p className="text-xs font-bold text-violet-950">Remove BG</p>
                <p className="text-[9px] text-violet-700">Studio Violet Backdrop</p>
              </div>
            </div>
            <button
              onClick={onToggleBgRemoved}
              className={`w-9 h-5 rounded-full transition-colors relative ${
                bgRemoved ? 'bg-violet-600' : 'bg-zinc-300'
              }`}
            >
              <span
                className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform ${
                  bgRemoved ? 'translate-x-4' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Toggle 2: AI Eye Contact */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-surface-soft border border-surface-border">
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4 text-violet-600" />
              <div>
                <p className="text-xs font-bold text-surface-text">AI Eye Contact</p>
                <p className="text-[9px] text-surface-muted">Real-time Gaze Lock</p>
              </div>
            </div>
            <button
              onClick={onToggleEyeContact}
              className={`w-9 h-5 rounded-full transition-colors relative ${
                eyeContact ? 'bg-violet-600' : 'bg-zinc-300'
              }`}
            >
              <span
                className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform ${
                  eyeContact ? 'translate-x-4' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Transform Properties (Opacity, Scale, Speed) */}
        <div className="space-y-4 pt-2 border-t border-surface-border">
          <span className="text-[10px] font-bold uppercase tracking-wider text-surface-subtle block">
            Layer Transform
          </span>

          {/* Opacity */}
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-surface-text mb-1">
              <span>Opacity</span>
              <span className="font-mono text-[11px] text-violet-700">{opacity}%</span>
            </div>
            <input
              type="range"
              min="10"
              max="100"
              value={opacity}
              onChange={(e) => onOpacityChange(Number(e.target.value))}
              className="w-full accent-violet-600 h-1.5 bg-surface-soft rounded-lg cursor-pointer"
            />
          </div>

          {/* Scale */}
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-surface-text mb-1">
              <span>Scale</span>
              <span className="font-mono text-[11px] text-violet-700">{scale}%</span>
            </div>
            <input
              type="range"
              min="50"
              max="150"
              value={scale}
              onChange={(e) => onScaleChange(Number(e.target.value))}
              className="w-full accent-violet-600 h-1.5 bg-surface-soft rounded-lg cursor-pointer"
            />
          </div>

          {/* Playback Speed */}
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-surface-text mb-1">
              <span>Speed Multiplier</span>
              <span className="font-mono text-[11px] text-violet-700">{speed}x</span>
            </div>
            <div className="grid grid-cols-4 gap-1 mt-1">
              {[0.75, 1, 1.25, 1.5].map((s) => (
                <button
                  key={s}
                  onClick={() => onSpeedChange(s)}
                  className={`py-1 rounded text-xs font-bold transition-all ${
                    speed === s
                      ? 'bg-violet-600 text-white'
                      : 'bg-surface-soft hover:bg-violet-50 text-surface-muted'
                  }`}
                >
                  {s}x
                </button>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Cloud Sync Status at Bottom */}
      <div className="pt-4 border-t border-surface-border">
        <div className="flex items-center gap-1.5 text-[10px] text-surface-muted">
          <ShieldCheck className="w-3.5 h-3.5 text-violet-600" />
          <span>Non-destructive timeline edits</span>
        </div>
      </div>

    </div>
  );
};
