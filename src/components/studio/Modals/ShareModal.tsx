import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Copy, Check, Share2, Globe, Lock, Users } from 'lucide-react';
import { Button } from '../../common/Button';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  projectName: string;
}

export const ShareModal: React.FC<ShareModalProps> = ({ isOpen, onClose, projectName }) => {
  const [copied, setCopied] = useState(false);
  const [accessLevel, setAccessLevel] = useState<'view' | 'edit'>('edit');
  const shareUrl = `https://zenxify.ai/project/${projectName.toLowerCase().replace(/[^a-z0-9]/g, '-')}-live`;

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-md rounded-3xl bg-white border border-surface-border p-6 shadow-2xl relative"
      >
        <div className="flex items-center justify-between pb-4 border-b border-surface-border mb-6">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-violet-600 text-white flex items-center justify-center shadow-md">
              <Share2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-surface-text">Collaborative Session</h3>
              <p className="text-xs text-surface-muted truncate max-w-[200px]">{projectName}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-surface-muted hover:text-surface-text hover:bg-violet-50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          {/* Permission selector */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setAccessLevel('edit')}
              className={`p-3 rounded-2xl text-left border transition-all ${
                accessLevel === 'edit'
                  ? 'bg-violet-50 text-violet-900 border-violet-400 font-bold'
                  : 'bg-surface-soft text-surface-muted border-surface-border'
              }`}
            >
              <Users className="w-4 h-4 text-violet-600 mb-1" />
              <p className="text-xs">Multiplayer Edit</p>
            </button>
            <button
              onClick={() => setAccessLevel('view')}
              className={`p-3 rounded-2xl text-left border transition-all ${
                accessLevel === 'view'
                  ? 'bg-violet-50 text-violet-900 border-violet-400 font-bold'
                  : 'bg-surface-soft text-surface-muted border-surface-border'
              }`}
            >
              <Globe className="w-4 h-4 text-violet-600 mb-1" />
              <p className="text-xs">Review & Comment</p>
            </button>
          </div>

          {/* Copy Link Field */}
          <div>
            <label className="text-xs font-bold text-surface-text block mb-1.5">
              Live Share Link
            </label>
            <div className="flex items-center gap-2 bg-surface-soft p-1.5 rounded-2xl border border-surface-border">
              <input
                type="text"
                readOnly
                value={shareUrl}
                className="w-full text-xs bg-transparent border-none outline-none text-surface-text px-2 font-mono"
              />
              <Button
                variant="primary"
                size="sm"
                onClick={handleCopy}
                icon={copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                className="!py-1.5 !px-3 !text-xs whitespace-nowrap"
              >
                {copied ? 'Copied!' : 'Copy'}
              </Button>
            </div>
          </div>

          <p className="text-[11px] text-surface-muted pt-1 text-center">
            Anyone with this link can {accessLevel === 'edit' ? 'join the live timeline' : 'view and comment'}.
          </p>
        </div>
      </motion.div>
    </div>
  );
};
