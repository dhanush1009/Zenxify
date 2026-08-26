import React, { useState, useEffect } from 'react';
import { StudioTopNav } from './StudioTopNav';
import { StudioSidebar, StudioTab } from './StudioSidebar';
import { StudioCanvas } from './StudioCanvas';
import { StudioTimeline } from './StudioTimeline';
import { StudioCopilot } from './StudioCopilot';
import { StudioInspector } from './StudioInspector';
import { ExportModal } from './Modals/ExportModal';
import { ShareModal } from './Modals/ShareModal';
import { INITIAL_STUDIO_CLIPS } from '../../data/sampleProjects';
import { VideoClip } from '../../types';

interface StudioLayoutProps {
  onExitStudio: () => void;
  initialTemplateTitle?: string;
}

export const StudioLayout: React.FC<StudioLayoutProps> = ({
  onExitStudio,
  initialTemplateTitle,
}) => {
  // Global Project State
  const [projectName, setProjectName] = useState(
    initialTemplateTitle ? `Project: ${initialTemplateTitle}` : 'Cyber_Reel_AI_Master.mp4'
  );
  const [aspectRatio, setAspectRatio] = useState<'16:9' | '9:16' | '1:1'>('16:9');
  const [activeTab, setActiveTab] = useState<StudioTab>('generate');

  // Timeline & Playback State
  const [clips, setClips] = useState<VideoClip[]>(INITIAL_STUDIO_CLIPS);
  const [history, setHistory] = useState<VideoClip[][]>([INITIAL_STUDIO_CLIPS]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [selectedClipId, setSelectedClipId] = useState<string | null>('clip-video-1');
  const [currentTime, setCurrentTime] = useState(0);
  const [totalDuration, setTotalDuration] = useState(30);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  // Inspector Properties State
  const [bgRemoved, setBgRemoved] = useState(false);
  const [eyeContact, setEyeContact] = useState(true);
  const [opacity, setOpacity] = useState(100);
  const [scale, setScale] = useState(100);
  const [speed, setSpeed] = useState(1);

  // Modals
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);

  // Update clips with undo history
  const updateClipsWithHistory = (newClips: VideoClip[]) => {
    const updatedHistory = history.slice(0, historyIndex + 1);
    updatedHistory.push(newClips);
    setHistory(updatedHistory);
    setHistoryIndex(updatedHistory.length - 1);
    setClips(newClips);
  };

  const handleUndo = () => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
      setClips(history[historyIndex - 1]);
    }
  };

  const handleRedo = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(historyIndex + 1);
      setClips(history[historyIndex + 1]);
    }
  };

  // Playback timer
  useEffect(() => {
    let timer: any;
    if (isPlaying) {
      timer = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= totalDuration) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 0.1;
        });
      }, 100);
    }
    return () => clearInterval(timer);
  }, [isPlaying, totalDuration]);

  // Handle AI Copilot Commands
  const handleExecuteCommand = (cmd: string) => {
    const lower = cmd.toLowerCase();

    if (lower.includes('reel') || lower.includes('9:16') || lower.includes('vertical')) {
      setAspectRatio('9:16');
    }
    if (lower.includes('background') || lower.includes('bg') || lower.includes('violet')) {
      setBgRemoved(true);
    }
    if (lower.includes('eye')) {
      setEyeContact(true);
    }
    if (lower.includes('subtitle') || lower.includes('caption')) {
      const newSubClip: VideoClip = {
        id: `sub-${Date.now()}`,
        title: '“Next-gen AI editing in real time”',
        type: 'subtitle',
        startTime: currentTime,
        duration: 6,
        color: 'bg-amber-500',
        trackIndex: 1,
        text: 'Next-gen AI editing in real time 🚀',
      };
      updateClipsWithHistory([...clips, newSubClip]);
    }
    if (lower.includes('cut') || lower.includes('pause') || lower.includes('smart')) {
      handleAutoSmartCut();
    }
    if (lower.includes('audio') || lower.includes('music') || lower.includes('synth')) {
      handleAddAudioTrack('Cybernetic Synth Ambient (AI)');
    }
  };

  const handleAddClip = (newClip: VideoClip) => {
    updateClipsWithHistory([...clips, newClip]);
    setSelectedClipId(newClip.id);
  };

  const handleDeleteClip = (id: string) => {
    updateClipsWithHistory(clips.filter((c) => c.id !== id));
    if (selectedClipId === id) setSelectedClipId(null);
  };

  const handleSplitClip = () => {
    if (!selectedClipId) return;
    const target = clips.find((c) => c.id === selectedClipId);
    if (!target) return;

    const splitPoint = Math.max(1, currentTime - target.startTime);
    if (splitPoint <= 0 || splitPoint >= target.duration) return;

    const firstHalf: VideoClip = {
      ...target,
      duration: splitPoint,
    };
    const secondHalf: VideoClip = {
      ...target,
      id: `${target.id}-part2`,
      title: `${target.title} (Part 2)`,
      startTime: target.startTime + splitPoint,
      duration: target.duration - splitPoint,
    };

    updateClipsWithHistory(
      clips.map((c) => (c.id === target.id ? firstHalf : c)).concat(secondHalf)
    );
  };

  const handleAutoSmartCut = () => {
    const updated = clips.map((c) => {
      if (c.type === 'video') {
        return { ...c, duration: Math.max(3, c.duration - 2), aiEnhanced: true };
      }
      return c;
    });
    updateClipsWithHistory(updated);
  };

  const handleGenerateTextToVideo = (prompt: string, style: string) => {
    const generatedClip: VideoClip = {
      id: `gen-${Date.now()}`,
      title: `AI: ${prompt.slice(0, 20)}...`,
      type: 'video',
      startTime: currentTime,
      duration: 6,
      color: 'bg-violet-600',
      trackIndex: 0,
      aiEnhanced: true,
    };
    updateClipsWithHistory([...clips, generatedClip]);
    setSelectedClipId(generatedClip.id);
  };

  const handleGenerateSubtitles = (style: string) => {
    const subClip: VideoClip = {
      id: `sub-${Date.now()}`,
      title: `[${style}] Transcribed Captions`,
      type: 'subtitle',
      startTime: 0,
      duration: 15,
      color: 'bg-amber-500',
      trackIndex: 1,
      text: 'Experience pure creative flow with Zenxify AI',
    };
    updateClipsWithHistory([...clips, subClip]);
  };

  const handleAddAudioTrack = (title: string) => {
    const audioClip: VideoClip = {
      id: `audio-${Date.now()}`,
      title: title,
      type: 'audio',
      startTime: 0,
      duration: 30,
      color: 'bg-purple-600',
      trackIndex: 2,
      waveform: [30, 50, 80, 100, 60, 40, 70, 90, 85, 40, 60, 95, 70, 50, 80],
    };
    updateClipsWithHistory([...clips, audioClip]);
  };

  const selectedClip = clips.find((c) => c.id === selectedClipId) || null;

  return (
    <div className="fixed inset-0 z-50 bg-white flex flex-col overflow-hidden">
      
      {/* Top Header */}
      <StudioTopNav
        projectName={projectName}
        onProjectNameChange={setProjectName}
        aspectRatio={aspectRatio}
        onAspectRatioChange={setAspectRatio}
        onExportClick={() => setIsExportOpen(true)}
        onShareClick={() => setIsShareOpen(true)}
        onExitStudio={onExitStudio}
        onUndo={handleUndo}
        onRedo={handleRedo}
        canUndo={historyIndex > 0}
        canRedo={historyIndex < history.length - 1}
      />

      {/* Main Studio Middle Body */}
      <div className="flex-1 flex overflow-hidden relative">
        
        {/* Left Tool Sidebar */}
        <StudioSidebar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          onAddClip={handleAddClip}
          onGenerateTextToVideo={handleGenerateTextToVideo}
          onGenerateSubtitles={handleGenerateSubtitles}
          onAddAudioTrack={handleAddAudioTrack}
        />

        {/* Center Workspace (Canvas + AI Copilot Prompt) */}
        <div className="flex-1 flex flex-col relative overflow-hidden">
          <StudioCopilot onExecuteCommand={handleExecuteCommand} />

          <StudioCanvas
            aspectRatio={aspectRatio}
            isPlaying={isPlaying}
            onTogglePlay={() => setIsPlaying(!isPlaying)}
            currentTime={currentTime}
            totalDuration={totalDuration}
            activeClips={clips}
            isMuted={isMuted}
            onToggleMute={() => setIsMuted(!isMuted)}
            bgRemoved={bgRemoved}
            eyeContactEnabled={eyeContact}
          />
        </div>

        {/* Right Inspector Sidebar */}
        <StudioInspector
          selectedClip={selectedClip}
          bgRemoved={bgRemoved}
          onToggleBgRemoved={() => setBgRemoved(!bgRemoved)}
          eyeContact={eyeContact}
          onToggleEyeContact={() => setEyeContact(!eyeContact)}
          opacity={opacity}
          onOpacityChange={setOpacity}
          scale={scale}
          onScaleChange={setScale}
          speed={speed}
          onSpeedChange={setSpeed}
        />

      </div>

      {/* Bottom Timeline */}
      <StudioTimeline
        clips={clips}
        selectedClipId={selectedClipId}
        onSelectClip={setSelectedClipId}
        onDeleteClip={handleDeleteClip}
        currentTime={currentTime}
        totalDuration={totalDuration}
        onSeek={setCurrentTime}
        isPlaying={isPlaying}
        onTogglePlay={() => setIsPlaying(!isPlaying)}
        onSplitClip={handleSplitClip}
        onAutoSmartCut={handleAutoSmartCut}
      />

      {/* Modals */}
      <ExportModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        projectName={projectName}
      />

      <ShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        projectName={projectName}
      />

    </div>
  );
};
