import React, { useState } from 'react';
import { 
  Sparkles, 
  Undo2, 
  Redo2, 
  CloudCheck, 
  Share2, 
  Download, 
  Smartphone, 
  Monitor, 
  Square, 
  ArrowLeft,
  ChevronDown
} from 'lucide-react';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';

interface StudioTopNavProps {
  projectName: string;
  onProjectNameChange: (name: string) => void;
  aspectRatio: '16:9' | '9:16' | '1:1';
  onAspectRatioChange: (ratio: '16:9' | '9:16' | '1:1') => void;
  onExportClick: () => void;
  onShareClick: () => void;
  onExitStudio: () => void;
  onUndo: () => void;
  onRedo: () => void;
  canUndo: boolean;
  canRedo: boolean;
}

export const StudioTopNav: React.FC<StudioTopNavProps> = ({
  projectName,
  onProjectNameChange,
  aspectRatio,
  onAspectRatioChange,
  onExportClick,
  onShareClick,
  onExitStudio,
  onUndo,
  onRedo,
  canUndo,
  canRedo,
}) => {
  const [isEditingTitle, setIsEditingTitle] = useState(false);

  return (
    <header className="h-14 bg-white border-b border-surface-border px-4 flex items-center justify-between select-none z-30 flex-shrink-0">
      
      {/* Left Area: Exit + Brand + Project Title */}
      <div className="flex items-center gap-3">
        <button
          onClick={onExitStudio}
          className="p-2 rounded-xl text-surface-muted hover:text-surface-text hover:bg-violet-50 transition-colors flex items-center gap-1.5 text-xs font-semibold"
          title="Return to Landing Page"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Landing</span>
        </button>

        <div className="h-5 w-px bg-surface-border hidden sm:block" />

        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-violet-600 text-white flex items-center justify-center shadow-sm">
            <Sparkles className="w-4 h-4" />
          </div>
          
          {/* Project Title Input */}
          <div className="flex flex-col">
            <input
              type="text"
              value={projectName}
              onChange={(e) => onProjectNameChange(e.target.value)}
              className="text-xs font-bold text-surface-text bg-transparent hover:bg-surface-soft focus:bg-white px-2 py-0.5 rounded-lg border border-transparent focus:border-violet-300 outline-none w-44 sm:w-60 truncate transition-all"
            />
            <div className="flex items-center gap-1 px-2 text-[10px] text-surface-subtle font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>Auto-saved to Cloud</span>
            </div>
          </div>
        </div>
      </div>

      {/* Center Area: Undo / Redo + Aspect Ratio Switcher */}
      <div className="flex items-center gap-2">
        <div className="hidden md:flex items-center bg-surface-soft border border-surface-border rounded-xl p-0.5">
          <button
            onClick={onUndo}
            disabled={!canUndo}
            className={`p-1.5 rounded-lg transition-colors ${
              canUndo ? 'text-surface-text hover:bg-white' : 'text-surface-subtle cursor-not-allowed'
            }`}
            title="Undo (Ctrl+Z)"
          >
            <Undo2 className="w-4 h-4" />
          </button>
          <button
            onClick={onRedo}
            disabled={!canRedo}
            className={`p-1.5 rounded-lg transition-colors ${
              canRedo ? 'text-surface-text hover:bg-white' : 'text-surface-subtle cursor-not-allowed'
            }`}
            title="Redo (Ctrl+Y)"
          >
            <Redo2 className="w-4 h-4" />
          </button>
        </div>

        {/* Aspect Ratio Switcher */}
        <div className="flex items-center bg-surface-soft border border-surface-border rounded-xl p-1 gap-1">
          {[
            { id: '16:9', label: '16:9', icon: Monitor, desc: 'Landscape' },
            { id: '9:16', label: '9:16', icon: Smartphone, desc: 'Reels / Shorts' },
            { id: '1:1', label: '1:1', icon: Square, desc: 'Square' },
          ].map((item) => {
            const isSelected = aspectRatio === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onAspectRatioChange(item.id as any)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                  isSelected
                    ? 'bg-white text-violet-700 shadow-sm border border-surface-border/80'
                    : 'text-surface-muted hover:text-surface-text hover:bg-white/50'
                }`}
                title={item.desc}
              >
                <item.icon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Area: Share + Export + User Avatar */}
      <div className="flex items-center gap-2.5">
        <Button
          variant="glass"
          size="sm"
          onClick={onShareClick}
          icon={<Share2 className="w-3.5 h-3.5" />}
          className="hidden sm:inline-flex"
        >
          Share
        </Button>

        <Button
          variant="primary"
          size="sm"
          glow
          onClick={onExportClick}
          icon={<Download className="w-3.5 h-3.5" />}
          className="!py-1.5 !px-3.5 font-bold"
        >
          Export 4K
        </Button>

        <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-violet-600 to-purple-500 text-white font-extrabold text-xs flex items-center justify-center shadow-sm ml-1 cursor-pointer">
          ZX
        </div>
      </div>

    </header>
  );
};
