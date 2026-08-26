import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  Send, 
  Wand2, 
  Scissors, 
  Subtitles, 
  Volume2, 
  Flame, 
  CheckCircle2, 
  X,
  Bot
} from 'lucide-react';
import { Button } from '../common/Button';

interface StudioCopilotProps {
  onExecuteCommand: (command: string) => void;
}

const QUICK_COMMANDS = [
  'Turn into 30s 9:16 Reel with subtitles',
  'Remove background & apply violet aura',
  'Cut all pauses and add upbeat synth audio',
  'Fix eye contact & upscale voiceover',
];

export const StudioCopilot: React.FC<StudioCopilotProps> = ({ onExecuteCommand }) => {
  const [prompt, setPrompt] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [lastAction, setLastAction] = useState<string | null>(null);

  const handleSubmit = (cmdText?: string) => {
    const command = cmdText || prompt;
    if (!command.trim()) return;

    setIsProcessing(true);
    setLastAction(`Executing: "${command}"...`);

    setTimeout(() => {
      onExecuteCommand(command);
      setIsProcessing(false);
      setLastAction(`Successfully applied: "${command}"`);
      setPrompt('');
      setTimeout(() => setLastAction(null), 4000);
    }, 1000);
  };

  return (
    <div className="absolute top-4 left-1/2 -translate-x-1/2 z-40 w-full max-w-2xl px-4 pointer-events-auto">
      
      {/* Floating Glassmorphic AI Prompt Bar */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white/95 backdrop-blur-xl border border-violet-200 shadow-float rounded-2xl p-2 transition-all hover:border-violet-400 focus-within:border-violet-500 focus-within:ring-4 focus-within:ring-violet-100"
      >
        <div className="flex items-center gap-2">
          
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-violet-600 to-purple-600 text-white flex items-center justify-center flex-shrink-0 shadow-sm">
            <Sparkles className="w-4 h-4 animate-pulse" />
          </div>

          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
            placeholder="Ask Zenx AI Copilot to edit your video (e.g. 'Turn into 30s Reel with subtitles')..."
            className="w-full text-xs font-semibold text-surface-text bg-transparent border-none outline-none placeholder:text-surface-subtle"
          />

          <Button
            variant="primary"
            size="sm"
            onClick={() => handleSubmit()}
            disabled={isProcessing}
            className="!py-1.5 !px-3 !text-xs whitespace-nowrap"
          >
            {isProcessing ? 'Thinking...' : 'Run Copilot ↵'}
          </Button>

        </div>

        {/* Suggestion Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pt-2 mt-1.5 border-t border-surface-border/60 no-scrollbar">
          <span className="text-[10px] font-bold text-surface-subtle uppercase tracking-wider flex items-center gap-1 pl-1">
            <Bot className="w-3 h-3 text-violet-600" /> Prompts:
          </span>
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              onClick={() => handleSubmit(cmd)}
              className="px-2.5 py-0.5 rounded-full bg-violet-50 hover:bg-violet-100 text-violet-900 text-[11px] font-medium whitespace-nowrap transition-colors border border-violet-200/70"
            >
              {cmd}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Floating Status Notification */}
      <AnimatePresence>
        {lastAction && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-2 text-center"
          >
            <span className="inline-flex items-center gap-1.5 bg-zinc-950/90 backdrop-blur-md text-white text-xs font-semibold px-4 py-1.5 rounded-full border border-white/20 shadow-xl">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              {lastAction}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
