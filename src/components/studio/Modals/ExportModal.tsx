import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { 
  X, 
  Download, 
  Sparkles, 
  CheckCircle2, 
  Cpu, 
  Video, 
  Sliders,
  Layers,
  ArrowRight
} from 'lucide-react';
import { Button } from '../../common/Button';
import { Badge } from '../../common/Badge';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  projectName: string;
}

export const ExportModal: React.FC<ExportModalProps> = ({ isOpen, onClose, projectName }) => {
  const [resolution, setResolution] = useState('4K (3840 x 2160)');
  const [framerate, setFramerate] = useState('60 FPS');
  const [format, setFormat] = useState('MP4 (H.265 / HEVC)');
  const [isRendering, setIsRendering] = useState(false);
  const [renderProgress, setRenderProgress] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    let interval: any;
    if (isRendering) {
      interval = setInterval(() => {
        setRenderProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsRendering(false);
            setIsCompleted(true);
            confetti({
              particleCount: 100,
              spread: 70,
              origin: { y: 0.6 },
              colors: ['#7C3AED', '#8B5CF6', '#DDD6FE', '#F59E0B']
            });
            return 100;
          }
          return prev + 5;
        });
      }, 120);
    }
    return () => clearInterval(interval);
  }, [isRendering]);

  const handleStartRender = () => {
    setIsRendering(true);
    setRenderProgress(0);
    setIsCompleted(false);
  };

  const handleResetAndClose = () => {
    setIsRendering(false);
    setIsCompleted(false);
    setRenderProgress(0);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-lg rounded-3xl bg-white border border-surface-border p-6 sm:p-8 shadow-2xl relative overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-surface-border mb-6">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-violet-600 text-white flex items-center justify-center shadow-md">
              <Download className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-surface-text">Export Video Master</h3>
              <p className="text-xs text-surface-muted truncate max-w-[240px]">{projectName}</p>
            </div>
          </div>
          <button
            onClick={handleResetAndClose}
            className="p-1.5 rounded-lg text-surface-muted hover:text-surface-text hover:bg-violet-50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Normal Form Settings when not rendering */}
        {!isRendering && !isCompleted && (
          <div className="space-y-4">
            {/* Resolution Selector */}
            <div>
              <label className="text-xs font-bold text-surface-text block mb-1.5">
                Resolution Output
              </label>
              <div className="grid grid-cols-3 gap-2">
                {['4K (3840 x 2160)', '1080p (1920 x 1080)', '720p HD'].map((res) => (
                  <button
                    key={res}
                    onClick={() => setResolution(res)}
                    className={`p-2.5 rounded-xl text-xs font-bold border transition-all ${
                      resolution === res
                        ? 'bg-violet-50 text-violet-900 border-violet-400 shadow-sm'
                        : 'bg-surface-soft text-surface-muted border-surface-border hover:border-violet-200'
                    }`}
                  >
                    {res.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* Framerate & Format */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-surface-text block mb-1.5">
                  Framerate
                </label>
                <select
                  value={framerate}
                  onChange={(e) => setFramerate(e.target.value)}
                  className="w-full text-xs font-semibold bg-surface-soft border border-surface-border rounded-xl p-2.5 outline-none focus:border-violet-400"
                >
                  <option>60 FPS (Ultra Smooth)</option>
                  <option>30 FPS (Standard)</option>
                  <option>24 FPS (Cinematic)</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-surface-text block mb-1.5">
                  Encoding Codec
                </label>
                <select
                  value={format}
                  onChange={(e) => setFormat(e.target.value)}
                  className="w-full text-xs font-semibold bg-surface-soft border border-surface-border rounded-xl p-2.5 outline-none focus:border-violet-400"
                >
                  <option>MP4 (H.265 / HEVC)</option>
                  <option>Apple ProRes 422</option>
                  <option>WebM (Alpha Channel)</option>
                </select>
              </div>
            </div>

            {/* Hardware Estimation Details */}
            <div className="p-3.5 bg-violet-50/70 border border-violet-200 rounded-2xl flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-violet-700" />
                <span className="font-semibold text-violet-950">Cloud Neural GPU Render</span>
              </div>
              <span className="text-violet-700 font-mono font-bold">~ 4.8s est.</span>
            </div>

            <Button
              variant="primary"
              size="lg"
              glow
              onClick={handleStartRender}
              icon={<Sparkles className="w-4 h-4" />}
              className="w-full mt-4 font-bold"
            >
              Start 4K Cloud Render
            </Button>
          </div>
        )}

        {/* Rendering Progress View */}
        {isRendering && (
          <div className="py-6 flex flex-col items-center text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-violet-100 flex items-center justify-center text-violet-700 animate-pulse">
              <Sparkles className="w-8 h-8" />
            </div>

            <div>
              <h4 className="text-base font-extrabold text-surface-text">
                Assembling Video Master ({renderProgress}%)
              </h4>
              <p className="text-xs text-surface-muted mt-1">
                Synthesizing multi-track clips, kinetic subtitles & color grades...
              </p>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-surface-soft h-3 rounded-full overflow-hidden border border-surface-border">
              <div
                className="h-full bg-gradient-to-r from-violet-600 to-purple-500 rounded-full transition-all duration-150"
                style={{ width: `${renderProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Completed View */}
        {isCompleted && (
          <div className="py-4 flex flex-col items-center text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 shadow-lg">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <h4 className="text-lg font-extrabold text-surface-text">
                Video Rendered Successfully!
              </h4>
              <p className="text-xs text-surface-muted mt-1">
                Your 4K 60fps video master is packaged and ready for download.
              </p>
            </div>

            <div className="w-full flex items-center gap-3 pt-2">
              <Button
                variant="primary"
                size="md"
                glow
                onClick={handleResetAndClose}
                icon={<Download className="w-4 h-4" />}
                className="flex-1 font-bold"
              >
                Download MP4 (64.2 MB)
              </Button>
              <Button
                variant="glass"
                size="md"
                onClick={handleResetAndClose}
                className="flex-1"
              >
                Done
              </Button>
            </div>
          </div>
        )}

      </motion.div>
    </div>
  );
};
