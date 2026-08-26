import React, { useRef, useState } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Volume2, 
  VolumeX, 
  Eye, 
  EyeOff, 
  Lock, 
  Unlock, 
  Scissors, 
  Trash2, 
  ZoomIn, 
  ZoomOut, 
  Layers, 
  Sparkles, 
  Plus,
  Wand2
} from 'lucide-react';
import { VideoClip } from '../../types';

interface StudioTimelineProps {
  clips: VideoClip[];
  selectedClipId: string | null;
  onSelectClip: (id: string | null) => void;
  onDeleteClip: (id: string) => void;
  currentTime: number;
  totalDuration: number;
  onSeek: (time: number) => void;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onSplitClip: () => void;
  onAutoSmartCut: () => void;
}

export const StudioTimeline: React.FC<StudioTimelineProps> = ({
  clips,
  selectedClipId,
  onSelectClip,
  onDeleteClip,
  currentTime,
  totalDuration,
  onSeek,
  isPlaying,
  onTogglePlay,
  onSplitClip,
  onAutoSmartCut,
}) => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [trackMuted, setTrackMuted] = useState<{ [key: number]: boolean }>({});

  const playheadPercent = (currentTime / totalDuration) * 100;

  const handleTimelineClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!timelineRef.current) return;
    const rect = timelineRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const newPercent = Math.max(0, Math.min(1, clickX / rect.width));
    onSeek(newPercent * totalDuration);
  };

  const tracks = [
    { index: 0, label: 'Video (V1)', color: 'bg-violet-600', icon: '🎬' },
    { index: 1, label: 'Captions (C1)', color: 'bg-amber-500', icon: '💬' },
    { index: 2, label: 'Audio (A1)', color: 'bg-purple-600', icon: '🎵' },
    { index: 3, label: 'Effects (FX)', color: 'bg-fuchsia-500', icon: '✨' },
  ];

  return (
    <div className="h-64 bg-white border-t border-surface-border flex flex-col select-none z-20 flex-shrink-0">
      
      {/* Timeline Controls Header */}
      <div className="h-10 bg-surface-soft px-4 border-b border-surface-border flex items-center justify-between">
        
        {/* Playback Controls & Smart Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={onTogglePlay}
            className="p-1.5 rounded-lg bg-violet-600 hover:bg-violet-700 text-white shadow-sm transition-colors"
            title={isPlaying ? 'Pause (Space)' : 'Play (Space)'}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-white" />}
          </button>

          <button
            onClick={() => onSeek(0)}
            className="p-1.5 rounded-lg bg-white border border-surface-border hover:bg-violet-50 text-surface-muted hover:text-surface-text"
            title="Rewind to start"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          <div className="h-4 w-px bg-surface-border mx-1" />

          <button
            onClick={onSplitClip}
            className="px-2.5 py-1 rounded-lg bg-white border border-surface-border hover:bg-violet-50 text-xs font-semibold text-surface-text flex items-center gap-1"
            title="Split Clip at Playhead (S)"
          >
            <Scissors className="w-3 h-3 text-violet-600" />
            <span>Split</span>
          </button>

          {selectedClipId && (
            <button
              onClick={() => onDeleteClip(selectedClipId)}
              className="px-2.5 py-1 rounded-lg bg-red-50 border border-red-200 hover:bg-red-100 text-xs font-semibold text-red-700 flex items-center gap-1"
              title="Delete Selected Clip (Del)"
            >
              <Trash2 className="w-3 h-3" />
              <span>Delete</span>
            </button>
          )}

          <button
            onClick={onAutoSmartCut}
            className="px-2.5 py-1 rounded-lg bg-violet-100 border border-violet-300 hover:bg-violet-200 text-xs font-bold text-violet-900 flex items-center gap-1 shadow-sm"
          >
            <Wand2 className="w-3 h-3 text-violet-700" />
            <span>AI Smart Cut</span>
          </button>
        </div>

        {/* Timecode & Zoom Controls */}
        <div className="flex items-center gap-4">
          <span className="text-xs font-mono font-bold text-violet-900 bg-violet-50 px-2 py-0.5 rounded border border-violet-200">
            {currentTime.toFixed(1)}s / {totalDuration.toFixed(1)}s
          </span>

          <div className="flex items-center gap-1 bg-white border border-surface-border rounded-lg p-0.5">
            <button
              onClick={() => setZoomLevel((z) => Math.max(0.75, z - 0.25))}
              className="p-1 text-surface-muted hover:text-surface-text"
              title="Zoom Out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="text-[10px] font-mono px-1 text-surface-muted">{Math.round(zoomLevel * 100)}%</span>
            <button
              onClick={() => setZoomLevel((z) => Math.min(2, z + 0.25))}
              className="p-1 text-surface-muted hover:text-surface-text"
              title="Zoom In"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>

      {/* Main Track Workspace Area */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Left Track Headers */}
        <div className="w-36 bg-surface-soft border-r border-surface-border flex flex-col justify-around py-1 flex-shrink-0">
          {tracks.map((trk) => (
            <div key={trk.index} className="h-11 px-3 flex items-center justify-between text-xs font-semibold text-surface-text border-b border-surface-border/40">
              <span className="flex items-center gap-1.5 text-[11px] font-bold">
                <span>{trk.icon}</span>
                <span className="truncate">{trk.label}</span>
              </span>
              <button
                onClick={() => setTrackMuted((prev) => ({ ...prev, [trk.index]: !prev[trk.index] }))}
                className="text-surface-subtle hover:text-surface-text"
              >
                {trackMuted[trk.index] ? <VolumeX className="w-3 h-3 text-red-500" /> : <Volume2 className="w-3 h-3" />}
              </button>
            </div>
          ))}
        </div>

        {/* Right Timeline Canvas (Clips + Playhead) */}
        <div
          ref={timelineRef}
          onClick={handleTimelineClick}
          className="flex-1 bg-zinc-50 relative overflow-x-auto cursor-pointer p-1 flex flex-col justify-around"
        >
          {/* Vertical Playhead Scrub Line */}
          <div
            className="absolute top-0 bottom-0 w-0.5 bg-violet-600 z-30 pointer-events-none transition-all duration-75"
            style={{ left: `${playheadPercent}%` }}
          >
            <div className="w-3 h-3 bg-violet-600 rounded-full -ml-1.5 -mt-0.5 shadow-md border-2 border-white" />
          </div>

          {/* Time Ruler Ticks */}
          <div className="absolute top-0 left-0 right-0 h-4 border-b border-surface-border/60 flex items-center justify-between px-2 text-[9px] font-mono text-surface-subtle pointer-events-none">
            <span>0s</span>
            <span>5s</span>
            <span>10s</span>
            <span>15s</span>
            <span>20s</span>
            <span>25s</span>
            <span>30s</span>
          </div>

          {/* Tracks 0 to 3 */}
          {tracks.map((trk) => {
            const trackClips = clips.filter((c) => c.trackIndex === trk.index);
            return (
              <div
                key={trk.index}
                className="h-11 relative bg-white/70 rounded-lg border border-surface-border/60 flex items-center px-1"
              >
                {trackClips.map((clip) => {
                  const leftPos = (clip.startTime / totalDuration) * 100;
                  const widthPos = (clip.duration / totalDuration) * 100;
                  const isSelected = selectedClipId === clip.id;

                  return (
                    <div
                      key={clip.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectClip(clip.id);
                      }}
                      style={{ left: `${leftPos}%`, width: `${widthPos}%` }}
                      className={`absolute top-1 bottom-1 rounded-md px-2 flex items-center justify-between text-xs font-bold transition-all shadow-sm cursor-grab active:cursor-grabbing truncate ${
                        clip.type === 'video' ? 'bg-violet-600 text-white' :
                        clip.type === 'subtitle' ? 'bg-amber-100 border border-amber-400 text-amber-900' :
                        clip.type === 'audio' ? 'bg-purple-100 border border-purple-400 text-purple-900' :
                        'bg-fuchsia-600 text-white'
                      } ${isSelected ? 'ring-2 ring-violet-900 ring-offset-1 shadow-md' : 'hover:opacity-90'}`}
                    >
                      <span className="truncate text-[10px]">{clip.title}</span>
                      {clip.aiEnhanced && (
                        <Sparkles className="w-2.5 h-2.5 text-white/80 flex-shrink-0 ml-1" />
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })}

        </div>

      </div>

    </div>
  );
};
