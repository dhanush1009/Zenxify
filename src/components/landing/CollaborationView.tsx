import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  MessageSquare, 
  History, 
  CheckCircle2, 
  Share2, 
  MousePointer2, 
  Lock, 
  Eye, 
  ThumbsUp, 
  Clock,
  Sparkles
} from 'lucide-react';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';

interface CollaborationViewProps {
  onOpenStudio: () => void;
}

export const CollaborationView: React.FC<CollaborationViewProps> = ({ onOpenStudio }) => {
  const [activeTab, setActiveTab] = useState<'comments' | 'history'>('comments');

  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="violet" size="md" className="mb-3">
            Real-Time Multiplayer
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-surface-text">
            Create Together. <span className="text-gradient-purple-vivid">Anywhere.</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-surface-muted">
            Seamlessly review, comment, and co-edit on frame-accurate video timelines with clients, producers, and marketing teams worldwide.
          </p>
        </div>

        {/* Live Collaborative Preview Canvas */}
        <div className="rounded-3xl bg-white border border-surface-border shadow-2xl shadow-violet-500/10 overflow-hidden">
          
          {/* Top Bar with Active Users & Approval Status */}
          <div className="bg-surface-soft px-6 py-4 border-b border-surface-border flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full bg-violet-600 border-2 border-white text-white text-xs font-bold flex items-center justify-center shadow-sm">
                  EK
                </div>
                <div className="w-8 h-8 rounded-full bg-purple-500 border-2 border-white text-white text-xs font-bold flex items-center justify-center shadow-sm">
                  MR
                </div>
                <div className="w-8 h-8 rounded-full bg-indigo-500 border-2 border-white text-white text-xs font-bold flex items-center justify-center shadow-sm">
                  ST
                </div>
                <div className="w-8 h-8 rounded-full bg-emerald-500 border-2 border-white text-white text-xs font-bold flex items-center justify-center shadow-sm">
                  AI
                </div>
              </div>
              <span className="text-xs font-semibold text-surface-muted">
                4 Team Members Live in Session
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1 rounded-full text-xs font-bold">
                <CheckCircle2 className="w-3.5 h-3.5" /> Client Approved (v4.2)
              </span>
              <Button variant="glass" size="sm" icon={<Share2 className="w-3.5 h-3.5" />}>
                Share Link
              </Button>
            </div>
          </div>

          {/* Main Grid: Video Player with Multi-cursor & Comment Sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[420px]">
            
            {/* Left: Video Canvas with Dynamic Live Cursors */}
            <div className="lg:col-span-8 bg-zinc-950 p-6 relative overflow-hidden flex items-center justify-center">
              <div className="relative w-full aspect-video rounded-2xl bg-slate-900 border border-white/10 overflow-hidden flex items-center justify-center shadow-2xl">
                
                {/* Live Animated Cursors */}
                <motion.div
                  animate={{ x: [0, 80, 20, 0], y: [0, -40, 30, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute top-1/3 left-1/4 z-30 flex items-center gap-1.5 pointer-events-none"
                >
                  <MousePointer2 className="w-4 h-4 text-violet-400 fill-violet-400" />
                  <span className="bg-violet-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-md">
                    Elena (Creative Lead)
                  </span>
                </motion.div>

                <motion.div
                  animate={{ x: [0, -60, 40, 0], y: [0, 50, -20, 0] }}
                  transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                  className="absolute bottom-1/3 right-1/4 z-30 flex items-center gap-1.5 pointer-events-none"
                >
                  <MousePointer2 className="w-4 h-4 text-purple-400 fill-purple-400" />
                  <span className="bg-purple-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-md">
                    Marcus (Producer)
                  </span>
                </motion.div>

                {/* Frame-accurate pin comment marker on video */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/95 rounded-2xl p-3 shadow-2xl border border-violet-300 max-w-xs z-20 backdrop-blur-md">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-2 h-2 rounded-full bg-violet-600" />
                    <span className="text-[11px] font-bold text-surface-text">Elena at 00:14:02</span>
                  </div>
                  <p className="text-xs text-surface-muted">
                    “Let's increase the glow contrast on the 3D text overlay here.”
                  </p>
                </div>

                {/* Video Playback Visual */}
                <div className="text-center p-6">
                  <p className="text-white text-base font-bold">Campaign_Master_Cut_Final.mp4</p>
                  <p className="text-zinc-400 text-xs mt-1">Multiplayer sync latency: 8ms</p>
                </div>
              </div>
            </div>

            {/* Right: Comments & Version History Sidebar */}
            <div className="lg:col-span-4 bg-white p-5 flex flex-col justify-between border-l border-surface-border">
              <div>
                <div className="flex items-center gap-2 border-b border-surface-border pb-3 mb-4">
                  <button
                    onClick={() => setActiveTab('comments')}
                    className={`text-xs font-bold pb-1 transition-all ${
                      activeTab === 'comments' ? 'text-violet-700 border-b-2 border-violet-600' : 'text-surface-muted'
                    }`}
                  >
                    Comments (4)
                  </button>
                  <button
                    onClick={() => setActiveTab('history')}
                    className={`text-xs font-bold pb-1 transition-all ${
                      activeTab === 'history' ? 'text-violet-700 border-b-2 border-violet-600' : 'text-surface-muted'
                    }`}
                  >
                    Version History (v4.2)
                  </button>
                </div>

                {/* Comments Stream */}
                {activeTab === 'comments' ? (
                  <div className="space-y-3">
                    <div className="p-3 rounded-xl bg-surface-soft border border-surface-border text-left">
                      <div className="flex items-center justify-between text-[11px] mb-1">
                        <strong className="text-surface-text font-bold">Marcus R.</strong>
                        <span className="text-surface-subtle">2m ago</span>
                      </div>
                      <p className="text-xs text-surface-muted">
                        “The voiceover cadence is spotless. Ready for client sign-off!”
                      </p>
                    </div>

                    <div className="p-3 rounded-xl bg-violet-50/70 border border-violet-200 text-left">
                      <div className="flex items-center justify-between text-[11px] mb-1">
                        <strong className="text-violet-900 font-bold">Zenxify AI Bot</strong>
                        <span className="text-violet-600 font-semibold">Auto-check</span>
                      </div>
                      <p className="text-xs text-violet-950">
                        “All subtitles verified against Whisper-v3 dictionary. 0 typos found.”
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2 text-xs">
                    <div className="p-2.5 bg-violet-50 rounded-xl border border-violet-200 flex items-center justify-between">
                      <div>
                        <strong className="text-violet-900 block">v4.2 — Client Cut (Current)</strong>
                        <span className="text-[10px] text-violet-600">Saved by Elena • 10m ago</span>
                      </div>
                      <Badge variant="violet" size="sm">Active</Badge>
                    </div>
                    <div className="p-2.5 bg-white rounded-xl border border-surface-border flex items-center justify-between text-surface-muted">
                      <div>
                        <strong className="text-surface-text block">v4.1 — Audio Balanced</strong>
                        <span className="text-[10px] text-surface-subtle">Saved by Marcus • 1h ago</span>
                      </div>
                      <button className="text-[10px] text-violet-600 font-bold hover:underline">Revert</button>
                    </div>
                  </div>
                )}
              </div>

              {/* Quick Input Bar */}
              <div className="mt-4 pt-3 border-t border-surface-border">
                <input
                  type="text"
                  placeholder="Add timestamped comment..."
                  className="w-full text-xs bg-surface-soft rounded-xl p-2.5 border border-surface-border outline-none focus:border-violet-400"
                />
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
