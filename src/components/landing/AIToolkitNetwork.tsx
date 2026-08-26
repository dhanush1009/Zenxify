import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  FileText, 
  Mic, 
  Subtitles, 
  Eraser, 
  Scissors, 
  Eye, 
  Zap, 
  ArrowRight,
  Cpu,
  Layers,
  CheckCircle2
} from 'lucide-react';
import { AI_TOOLS_DATA } from '../../data/toolsData';
import { AIEngineTool } from '../../types';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';

interface AIToolkitNetworkProps {
  onOpenStudio: () => void;
}

export const AIToolkitNetwork: React.FC<AIToolkitNetworkProps> = ({ onOpenStudio }) => {
  const [selectedTool, setSelectedTool] = useState<AIEngineTool>(AI_TOOLS_DATA[1]); // Video Generator default
  const [hoveredTool, setHoveredTool] = useState<string | null>(null);

  const getToolIcon = (iconName: string) => {
    switch (iconName) {
      case 'FileText': return <FileText className="w-5 h-5" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5" />;
      case 'Mic': return <Mic className="w-5 h-5" />;
      case 'Subtitles': return <Subtitles className="w-5 h-5" />;
      case 'Eraser': return <Eraser className="w-5 h-5" />;
      case 'Scissors': return <Scissors className="w-5 h-5" />;
      case 'Eye': return <Eye className="w-5 h-5" />;
      case 'Zap': return <Zap className="w-5 h-5" />;
      default: return <Cpu className="w-5 h-5" />;
    }
  };

  return (
    <section className="py-24 bg-surface-soft/60 border-y border-surface-border relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-violet-200/40 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="violet" size="md" className="mb-3">
            Ecosystem Architecture
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-surface-text">
            Your Complete <span className="text-gradient-purple-vivid">AI Video Toolkit</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-surface-muted">
            All specialized neural modules interconnected seamlessly around the central Zenxify Core. Click any node to explore its capabilities.
          </p>
        </div>

        {/* Futuristic Connected Node Map (Desktop) & Grid (Mobile) */}
        <div className="relative rounded-3xl bg-white border border-surface-border p-6 sm:p-12 shadow-2xl overflow-hidden min-h-[580px] flex flex-col justify-between">
          
          {/* SVG Connection Lines */}
          <svg className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-0">
            <defs>
              <linearGradient id="violetGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#C4B5FD" stopOpacity="0.2" />
              </linearGradient>
            </defs>
            {AI_TOOLS_DATA.map((tool) => {
              const isTarget = selectedTool.id === tool.id || hoveredTool === tool.id;
              return (
                <g key={tool.id}>
                  {/* Base Line */}
                  <line
                    x1="50%"
                    y1="50%"
                    x2={`${tool.xPos}%`}
                    y2={`${tool.yPos}%`}
                    stroke={isTarget ? '#7C3AED' : '#E9E5F2'}
                    strokeWidth={isTarget ? '2.5' : '1.5'}
                    strokeDasharray={isTarget ? 'none' : '4 4'}
                    className="transition-all duration-300"
                  />
                  {/* Flowing animated particle */}
                  {isTarget && (
                    <motion.circle
                      r="4"
                      fill="#7C3AED"
                      initial={{ cx: '50%', cy: '50%' }}
                      animate={{ cx: `${tool.xPos}%`, cy: `${tool.yPos}%` }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                    />
                  )}
                </g>
              );
            })}
          </svg>

          {/* Central Glowing AI Engine Hub */}
          <div className="hidden lg:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex-col items-center">
            <motion.div
              animate={{ scale: [1, 1.04, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="w-36 h-36 rounded-full bg-gradient-to-tr from-violet-600 via-purple-600 to-indigo-600 p-1 shadow-glow flex items-center justify-center text-white cursor-pointer"
              onClick={onOpenStudio}
            >
              <div className="w-full h-full rounded-full bg-white/10 backdrop-blur-md flex flex-col items-center justify-center text-center p-3">
                <Cpu className="w-8 h-8 text-white mb-1 animate-pulse" />
                <span className="text-[11px] font-extrabold tracking-wider uppercase">ZENX CORE</span>
                <span className="text-[9px] text-violet-200 font-mono">Neural Engine</span>
              </div>
            </motion.div>
          </div>

          {/* Interactive Floating Tool Nodes (Desktop absolute positioning) */}
          <div className="hidden lg:block relative w-full h-[400px] z-10">
            {AI_TOOLS_DATA.map((tool) => {
              const isSelected = selectedTool.id === tool.id;
              return (
                <motion.button
                  key={tool.id}
                  onClick={() => setSelectedTool(tool)}
                  onMouseEnter={() => setHoveredTool(tool.id)}
                  onMouseLeave={() => setHoveredTool(null)}
                  whileHover={{ scale: 1.1 }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 p-3 rounded-2xl flex items-center gap-3 transition-all duration-300 backdrop-blur-md ${
                    isSelected
                      ? 'bg-violet-600 text-white shadow-xl shadow-violet-500/30 ring-4 ring-violet-100 scale-105'
                      : 'bg-white/95 text-surface-text border border-surface-border hover:border-violet-300 shadow-md hover:shadow-card-hover'
                  }`}
                  style={{ left: `${tool.xPos}%`, top: `${tool.yPos}%` }}
                >
                  <div className={`p-2 rounded-xl ${isSelected ? 'bg-white/20 text-white' : 'bg-violet-50 text-violet-600'}`}>
                    {getToolIcon(tool.icon)}
                  </div>
                  <div className="text-left pr-1">
                    <p className="text-xs font-bold whitespace-nowrap">{tool.name}</p>
                    <p className={`text-[10px] ${isSelected ? 'text-violet-200' : 'text-surface-muted'}`}>
                      {tool.status}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Mobile Grid Layout for Tool Nodes */}
          <div className="lg:hidden grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
            {AI_TOOLS_DATA.map((tool) => {
              const isSelected = selectedTool.id === tool.id;
              return (
                <button
                  key={tool.id}
                  onClick={() => setSelectedTool(tool)}
                  className={`p-3 rounded-2xl flex flex-col items-center text-center gap-2 border transition-all ${
                    isSelected
                      ? 'bg-violet-600 text-white border-violet-600 shadow-md'
                      : 'bg-white text-surface-text border-surface-border'
                  }`}
                >
                  <div className={`p-2 rounded-xl ${isSelected ? 'bg-white/20 text-white' : 'bg-violet-50 text-violet-600'}`}>
                    {getToolIcon(tool.icon)}
                  </div>
                  <span className="text-xs font-bold">{tool.name}</span>
                </button>
              );
            })}
          </div>

          {/* Selected Tool Details Card Banner at bottom */}
          <div className="relative z-20 bg-surface-soft/90 rounded-2xl p-4 sm:p-6 border border-surface-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-violet-600 text-white flex items-center justify-center shadow-md shadow-violet-500/25 flex-shrink-0">
                {getToolIcon(selectedTool.icon)}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-base font-extrabold text-surface-text">{selectedTool.name}</h4>
                  <Badge variant="violet" size="sm">{selectedTool.category}</Badge>
                </div>
                <p className="text-xs text-surface-muted mt-1 max-w-2xl leading-relaxed">
                  {selectedTool.description}
                </p>
              </div>
            </div>

            <Button
              variant="primary"
              size="sm"
              onClick={onOpenStudio}
              icon={<Sparkles className="w-4 h-4" />}
              className="flex-shrink-0 w-full sm:w-auto"
            >
              {selectedTool.featuredAction}
            </Button>
          </div>

        </div>

      </div>
    </section>
  );
};
