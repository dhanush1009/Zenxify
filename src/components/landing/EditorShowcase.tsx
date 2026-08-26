import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FolderOpen, 
  Wand2, 
  Image as ImageIcon, 
  LayoutTemplate, 
  Bookmark, 
  Play, 
  Pause, 
  Volume2, 
  Maximize2, 
  Sparkles, 
  MessageSquare, 
  Layers, 
  Scissors, 
  Subtitles, 
  Zap, 
  Check, 
  Send,
  Home,
  CheckCircle2,
  Sliders
} from 'lucide-react';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';

interface EditorShowcaseProps {
  onOpenStudio: () => void;
}

const COPILOT_CHIPS = [
  { id: 'subtitles', label: 'Add subtitles', icon: Subtitles, response: 'Generating animated 60fps kinetic subtitles with keyword highlights...' },
  { id: 'bg-remove', label: 'Remove background', icon: Sparkles, response: 'Rotoscoping subject depth & applying clean studio violet backdrop...' },
  { id: 'silence', label: 'Remove silence', icon: Scissors, response: 'Detected 14 dead-air gaps. Auto-trimmed 42 seconds of pauses.' },
  { id: 'highlights', label: 'Create highlights', icon: Zap, response: 'Analyzed speech energy & retention peaks. Created 3 viral reels.' },
  { id: 'audio-fix', label: 'Improve audio', icon: Volume2, response: 'Normalized LUFS to -14dB, removed room reverb and equalized voice tone.' },
  { id: 'style', label: 'Change video style', icon: Wand2, response: 'Applied Cinematic Cyber-Violet color grade & subtle lens flares.' },
];

export const EditorShowcase: React.FC<EditorShowcaseProps> = ({ onOpenStudio }) => {
  const [activeTab, setActiveTab] = useState<'tools' | 'media' | 'templates'>('tools');
  const [isPlaying, setIsPlaying] = useState(false);
  const [resolution, setResolution] = useState('4K 60fps');
  const [appliedCopilotChip, setAppliedCopilotChip] = useState<string>('subtitles');
  const [copilotLog, setCopilotLog] = useState('Generating animated 60fps kinetic subtitles with keyword highlights...');
  const [isProcessing, setIsProcessing] = useState(false);
  const [playheadPos, setPlayheadPos] = useState(42); // percentage

  const handleChipClick = (chip: typeof COPILOT_CHIPS[0]) => {
    setAppliedCopilotChip(chip.id);
    setIsProcessing(true);
    setTimeout(() => {
      setCopilotLog(chip.response);
      setIsProcessing(false);
    }, 700);
  };

  return (
    <section id="editor-showcase" className="py-24 bg-surface-soft/80 border-y border-surface-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <Badge variant="violet" size="md" className="mb-3">
            Autonomous Creative Studio
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-surface-text">
            The Studio That <span className="text-gradient-purple-vivid">Thinks With You.</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-surface-muted">
            Experience an uncompromising workstation. A clean, hyper-responsive canvas powered by intelligent Copilot commands and an ultra-precise timeline.
          </p>
        </div>

        {/* Large Interactive Studio Showcase Container */}
        <div className="rounded-3xl bg-white border border-surface-border shadow-2xl shadow-violet-500/10 overflow-hidden">
          
          {/* Top Bar */}
          <div className="bg-white px-5 py-3.5 border-b border-surface-border flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-400" />
                <span className="w-3 h-3 rounded-full bg-amber-400" />
                <span className="w-3 h-3 rounded-full bg-emerald-400" />
              </div>
              <div className="h-4 w-px bg-surface-border" />
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-surface-text">Zenxify Studio</span>
                <span className="text-xs text-surface-subtle">/ Project_Hyperdrive_V4</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <select
                value={resolution}
                onChange={(e) => setResolution(e.target.value)}
                className="text-xs bg-surface-soft border border-surface-border rounded-lg px-2.5 py-1 font-semibold text-surface-text outline-none cursor-pointer hover:border-violet-300"
              >
                <option>4K 60fps (ProRes)</option>
                <option>1080p 60fps (Web)</option>
                <option>9:16 Shorts (TikTok)</option>
              </select>

              <Button
                variant="primary"
                size="sm"
                onClick={onOpenStudio}
                icon={<Sparkles className="w-3.5 h-3.5" />}
              >
                Open Full Studio
              </Button>
            </div>
          </div>

          {/* Main 3-Column Layout (Sidebar + Canvas + Copilot) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[460px]">
            
            {/* Left Sidebar */}
            <div className="lg:col-span-2 bg-surface-soft border-r border-surface-border p-3 flex flex-col justify-between">
              <div className="space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-surface-subtle px-3 mb-2 block">
                  Studio Tools
                </span>
                {[
                  { name: 'Home', icon: Home },
                  { name: 'Projects', icon: FolderOpen },
                  { name: 'AI Tools', icon: Wand2, active: true },
                  { name: 'Media Kit', icon: ImageIcon },
                  { name: 'Templates', icon: LayoutTemplate },
                  { name: 'Brand Kit', icon: Bookmark },
                ].map((item) => (
                  <button
                    key={item.name}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                      item.active
                        ? 'bg-violet-600 text-white shadow-sm shadow-violet-500/30'
                        : 'text-surface-muted hover:bg-violet-50 hover:text-violet-900'
                    }`}
                  >
                    <item.icon className="w-4 h-4" />
                    <span>{item.name}</span>
                  </button>
                ))}
              </div>

              {/* Engine Status pill */}
              <div className="p-3 bg-white rounded-xl border border-surface-border text-left">
                <div className="flex items-center gap-1.5 text-[10px] font-bold text-violet-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-600 animate-pulse" />
                  Neural Engine: 64-Core
                </div>
                <p className="text-[10px] text-surface-subtle mt-0.5">Latency: 12ms</p>
              </div>
            </div>

            {/* Middle Main Canvas Video Player */}
            <div className="lg:col-span-7 bg-zinc-950 p-4 sm:p-6 flex flex-col items-center justify-center relative overflow-hidden">
              
              {/* Video Player Display */}
              <div className="w-full max-w-2xl aspect-video rounded-2xl bg-gradient-to-tr from-slate-900 via-indigo-950 to-purple-950 border border-white/10 relative overflow-hidden flex flex-col items-center justify-center shadow-2xl">
                
                {/* Simulated Content Visual */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-violet-500/20 via-transparent to-black" />
                
                <div className="relative z-10 flex flex-col items-center text-center p-6">
                  <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-violet-400 mb-3 shadow-glow">
                    <Sparkles className="w-7 h-7" />
                  </div>
                  <h4 className="text-white font-extrabold text-base sm:text-lg">
                    Autonomous Scene Composer
                  </h4>
                  <p className="text-violet-200/80 text-xs mt-1 max-w-sm">
                    {copilotLog}
                  </p>
                </div>

                {/* Dynamic Captions on Canvas */}
                <div className="absolute bottom-6 left-0 right-0 px-6 text-center z-20">
                  <span className="inline-block bg-black/80 backdrop-blur-md px-4 py-2 rounded-xl border border-violet-500/40 text-sm font-extrabold text-white">
                    <span className="text-violet-400">“Supercharge</span> your video editing in real time” 🔥
                  </span>
                </div>

                {/* Player Controls Bar */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-20">
                  <span className="bg-black/60 backdrop-blur-sm px-2.5 py-1 rounded-md text-xs font-mono text-white/90 border border-white/10">
                    00:12:48 / 00:30:00
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="p-2 rounded-lg bg-black/60 hover:bg-black/80 text-white backdrop-blur-sm border border-white/10 transition-colors"
                    >
                      {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
                    </button>
                    <button className="p-2 rounded-lg bg-black/60 hover:bg-black/80 text-white backdrop-blur-sm border border-white/10">
                      <Volume2 className="w-4 h-4" />
                    </button>
                    <button className="p-2 rounded-lg bg-black/60 hover:bg-black/80 text-white backdrop-blur-sm border border-white/10">
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right AI Assistant Panel (AI Copilot) */}
            <div className="lg:col-span-3 bg-white border-l border-surface-border p-4 sm:p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-violet-600 text-white flex items-center justify-center">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-bold text-surface-text">AI Copilot</span>
                  </div>
                  <Badge variant="violet" size="sm" dot>Online</Badge>
                </div>

                <div className="bg-violet-50/80 rounded-2xl p-3.5 border border-violet-200/80 mb-4">
                  <p className="text-xs font-semibold text-violet-950">
                    “What would you like to edit next?”
                  </p>
                  <p className="text-[11px] text-violet-700/80 mt-1">
                    Click any quick-action chip or type any instruction.
                  </p>
                </div>

                {/* Suggestion Chips */}
                <div className="space-y-2 mb-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-surface-subtle block">
                    Suggested Actions
                  </span>
                  <div className="grid grid-cols-2 gap-1.5">
                    {COPILOT_CHIPS.map((chip) => {
                      const isSelected = appliedCopilotChip === chip.id;
                      return (
                        <button
                          key={chip.id}
                          onClick={() => handleChipClick(chip)}
                          className={`px-2.5 py-2 rounded-xl text-left text-xs font-medium flex items-center gap-1.5 transition-all ${
                            isSelected
                              ? 'bg-violet-600 text-white shadow-sm'
                              : 'bg-surface-soft hover:bg-violet-50 text-surface-text border border-surface-border hover:border-violet-300'
                          }`}
                        >
                          <chip.icon className={`w-3.5 h-3.5 ${isSelected ? 'text-white' : 'text-violet-600'}`} />
                          <span className="truncate">{chip.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Simulated Assistant Response */}
                <div className="p-3 bg-surface-soft rounded-xl border border-surface-border text-left">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-surface-muted mb-1">
                    <CheckCircle2 className="w-3 h-3 text-violet-600" />
                    Copilot Execution:
                  </div>
                  {isProcessing ? (
                    <div className="flex items-center gap-2 text-xs text-violet-700 font-semibold py-1">
                      <Sparkles className="w-3.5 h-3.5 animate-spin text-violet-600" />
                      Analyzing audio & video layers...
                    </div>
                  ) : (
                    <p className="text-xs text-surface-text leading-snug">
                      {copilotLog}
                    </p>
                  )}
                </div>
              </div>

              {/* Chat Input */}
              <div className="mt-4 pt-3 border-t border-surface-border">
                <div className="flex items-center gap-2 bg-surface-soft rounded-xl p-1.5 border border-surface-border focus-within:border-violet-400">
                  <input
                    type="text"
                    placeholder="Ask Copilot..."
                    className="w-full text-xs bg-transparent border-none outline-none text-surface-text px-2"
                  />
                  <button
                    onClick={() => handleChipClick(COPILOT_CHIPS[3])}
                    className="p-1.5 rounded-lg bg-violet-600 text-white hover:bg-violet-700 transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

          </div>

          {/* Bottom Timeline */}
          <div className="bg-white border-t border-surface-border p-4">
            <div className="flex items-center justify-between mb-3 text-xs">
              <div className="flex items-center gap-3 font-semibold text-surface-muted">
                <span className="flex items-center gap-1 text-surface-text">
                  <Layers className="w-4 h-4 text-violet-600" /> Multi-Track Master Timeline
                </span>
                <span className="text-[11px] text-surface-subtle">• 4 Active Layers</span>
              </div>
              <div className="flex items-center gap-4 text-xs font-mono text-surface-muted">
                <span>00:00:00</span>
                <span className="font-bold text-violet-700">00:12:48</span>
                <span>00:30:00</span>
              </div>
            </div>

            {/* Timeline Track Area */}
            <div
              className="relative bg-surface-soft rounded-2xl border border-surface-border p-2 space-y-1.5 cursor-pointer select-none"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const clickX = e.clientX - rect.left;
                setPlayheadPos((clickX / rect.width) * 100);
              }}
            >
              {/* Playhead vertical line */}
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-violet-600 z-30 transition-all duration-75"
                style={{ left: `${playheadPos}%` }}
              >
                <div className="w-3 h-3 bg-violet-600 rounded-full -ml-1.5 -mt-1 shadow-md border-2 border-white" />
              </div>

              {/* Track 1: Video */}
              <div className="flex items-center gap-2">
                <span className="w-16 text-[10px] font-bold text-surface-subtle uppercase">Video</span>
                <div className="flex-1 grid grid-cols-12 gap-1.5 h-7">
                  <div className="col-span-5 bg-violet-600 text-white rounded-lg text-[10px] font-bold flex items-center px-3 truncate shadow-sm">
                    🎬 01_Cinematic_Opener.mp4
                  </div>
                  <div className="col-span-4 bg-violet-500 text-white rounded-lg text-[10px] font-bold flex items-center px-3 truncate shadow-sm">
                    ✨ 02_AI_Synthetic_Broll.mp4
                  </div>
                  <div className="col-span-3 bg-violet-700 text-white rounded-lg text-[10px] font-bold flex items-center px-3 truncate shadow-sm">
                    🎯 03_CTA_Outro.mp4
                  </div>
                </div>
              </div>

              {/* Track 2: Subtitle */}
              <div className="flex items-center gap-2">
                <span className="w-16 text-[10px] font-bold text-surface-subtle uppercase">Subtitles</span>
                <div className="flex-1 grid grid-cols-12 gap-1.5 h-6">
                  <div className="col-span-6 bg-amber-100 border border-amber-300 text-amber-900 rounded-lg text-[10px] font-bold flex items-center px-3 truncate">
                    💬 “Supercharge your video editing in real time”
                  </div>
                  <div className="col-span-6 bg-amber-100 border border-amber-300 text-amber-900 rounded-lg text-[10px] font-bold flex items-center px-3 truncate">
                    💬 “Instant 4K export in minutes”
                  </div>
                </div>
              </div>

              {/* Track 3: Audio Waveform */}
              <div className="flex items-center gap-2">
                <span className="w-16 text-[10px] font-bold text-surface-subtle uppercase">Audio</span>
                <div className="flex-1 bg-purple-50 border border-purple-200 rounded-lg h-6 px-3 flex items-center justify-between text-purple-900 text-[10px] font-bold">
                  <span>🎵 Cinematic Beat (Stem Split Mastered)</span>
                  <div className="flex items-center gap-0.5 h-3">
                    {[40, 70, 90, 60, 30, 80, 100, 75, 45, 90, 65, 80, 50, 95, 70, 40, 85, 90, 60, 30].map((h, i) => (
                      <span key={i} className="w-1 bg-purple-500 rounded-full" style={{ height: `${h}%` }} />
                    ))}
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
