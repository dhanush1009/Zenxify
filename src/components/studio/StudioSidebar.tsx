import React, { useState } from 'react';
import { 
  FolderOpen, 
  Sparkles, 
  Type, 
  Music, 
  Subtitles, 
  Wand2, 
  Layers, 
  LayoutTemplate, 
  Upload, 
  Plus, 
  Play, 
  Mic, 
  Sliders, 
  Check, 
  Video,
  Image as ImageIcon,
  Flame,
  Search,
  Zap
} from 'lucide-react';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';

export type StudioTab = 'media' | 'generate' | 'subtitles' | 'audio' | 'text' | 'effects' | 'templates';

interface StudioSidebarProps {
  activeTab: StudioTab;
  onSelectTab: (tab: StudioTab) => void;
  onAddClip: (clip: any) => void;
  onGenerateTextToVideo: (prompt: string, style: string) => void;
  onGenerateSubtitles: (style: string) => void;
  onAddAudioTrack: (title: string) => void;
}

export const StudioSidebar: React.FC<StudioSidebarProps> = ({
  activeTab,
  onSelectTab,
  onAddClip,
  onGenerateTextToVideo,
  onGenerateSubtitles,
  onAddAudioTrack,
}) => {
  // Text-to-Video State
  const [videoPrompt, setVideoPrompt] = useState('Cinematic aerial drone shot of futuristic neo-Tokyo at sunset');
  const [videoStyle, setVideoStyle] = useState('Cinematic 4K');
  const [isGeneratingVideo, setIsGeneratingVideo] = useState(false);

  // Subtitles State
  const [subStyle, setSubStyle] = useState('Hormozi Pop');

  // Media Library Mock
  const mediaLibrary = [
    { id: 'm1', title: 'Studio_Camera_A.mp4', duration: '0:14', type: 'video', thumb: '🎬' },
    { id: 'm2', title: 'B-Roll_Neon_Cyber.mp4', duration: '0:10', type: 'video', thumb: '✨' },
    { id: 'm3', title: 'Luxury_Product_3D.mp4', duration: '0:08', type: 'video', thumb: '💎' },
    { id: 'm4', title: 'Speaker_Podcast_Raw.mp4', duration: '0:30', type: 'video', thumb: '🎙️' },
  ];

  const handleRunTextToVideo = () => {
    setIsGeneratingVideo(true);
    setTimeout(() => {
      setIsGeneratingVideo(false);
      onGenerateTextToVideo(videoPrompt, videoStyle);
    }, 1200);
  };

  const navItems = [
    { id: 'generate' as StudioTab, label: 'AI Gen', icon: Sparkles },
    { id: 'media' as StudioTab, label: 'Media', icon: FolderOpen },
    { id: 'subtitles' as StudioTab, label: 'Captions', icon: Subtitles },
    { id: 'audio' as StudioTab, label: 'Audio', icon: Music },
    { id: 'text' as StudioTab, label: 'Text', icon: Type },
    { id: 'effects' as StudioTab, label: 'Effects', icon: Wand2 },
    { id: 'templates' as StudioTab, label: 'Templates', icon: LayoutTemplate },
  ];

  return (
    <div className="w-80 md:w-96 bg-white border-r border-surface-border flex h-full select-none flex-shrink-0 z-20">
      
      {/* Mini Icon Strip Navigation */}
      <div className="w-16 bg-surface-soft border-r border-surface-border py-4 flex flex-col items-center gap-2">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              className={`w-12 h-12 rounded-xl flex flex-col items-center justify-center gap-1 transition-all ${
                isActive
                  ? 'bg-violet-600 text-white shadow-md shadow-violet-500/20'
                  : 'text-surface-muted hover:text-violet-900 hover:bg-violet-50'
              }`}
              title={item.label}
            >
              <item.icon className="w-4 h-4" />
              <span className="text-[9px] font-bold">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Drawer Panel Content */}
      <div className="flex-1 p-4 overflow-y-auto flex flex-col justify-between">
        
        {/* ================= TAB 1: AI GENERATE (TEXT TO VIDEO) ================= */}
        {activeTab === 'generate' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-surface-border">
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-violet-600" />
                <h3 className="text-xs font-bold text-surface-text">Text to Video Synthesizer</h3>
              </div>
              <Badge variant="violet" size="sm">v4.0 Turbo</Badge>
            </div>

            <div>
              <label className="text-[11px] font-bold text-surface-muted block mb-1.5">
                Video Prompt
              </label>
              <textarea
                value={videoPrompt}
                onChange={(e) => setVideoPrompt(e.target.value)}
                rows={3}
                placeholder="Describe your scene in detail..."
                className="w-full text-xs bg-surface-soft border border-surface-border rounded-xl p-3 text-surface-text outline-none focus:border-violet-400 focus:bg-white resize-none"
              />
            </div>

            {/* Visual Style Selector */}
            <div>
              <label className="text-[11px] font-bold text-surface-muted block mb-1.5">
                Cinematic Style
              </label>
              <div className="grid grid-cols-2 gap-2">
                {['Cinematic 4K', 'Cyberpunk Neon', 'Photoreal Studio', '3D Isometric'].map((style) => (
                  <button
                    key={style}
                    onClick={() => setVideoStyle(style)}
                    className={`p-2 rounded-xl text-left text-xs font-semibold border transition-all ${
                      videoStyle === style
                        ? 'bg-violet-50 text-violet-900 border-violet-400 shadow-sm'
                        : 'bg-surface-soft text-surface-text border-surface-border hover:border-violet-200'
                    }`}
                  >
                    {style}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Inspiration Chips */}
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-surface-subtle block mb-1.5">
                Try Prompts
              </span>
              <div className="space-y-1.5">
                {[
                  'Hyper-lapse of London skyline with aurora borealis',
                  'Macro close-up of luxury watch mechanical gears',
                  'Futuristic hovercar gliding through glowing violet canyon'
                ].map((prompt) => (
                  <button
                    key={prompt}
                    onClick={() => setVideoPrompt(prompt)}
                    className="w-full text-left p-2 rounded-lg bg-surface-soft hover:bg-violet-50 text-[11px] text-surface-text border border-surface-border/70 truncate"
                  >
                    ✨ {prompt}
                  </button>
                ))}
              </div>
            </div>

            <Button
              variant="primary"
              size="md"
              glow
              onClick={handleRunTextToVideo}
              disabled={isGeneratingVideo}
              icon={<Sparkles className="w-4 h-4" />}
              className="w-full mt-2"
            >
              {isGeneratingVideo ? 'Synthesizing 4K Scene...' : 'Generate & Add to Timeline'}
            </Button>
          </div>
        )}

        {/* ================= TAB 2: MEDIA LIBRARY ================= */}
        {activeTab === 'media' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-surface-border">
              <h3 className="text-xs font-bold text-surface-text">Project Media Library</h3>
              <Badge variant="subtle" size="sm">4 Assets</Badge>
            </div>

            {/* Drag and Drop Zone */}
            <div className="border-2 border-dashed border-violet-200 hover:border-violet-400 bg-violet-50/40 rounded-2xl p-6 text-center transition-colors cursor-pointer">
              <Upload className="w-6 h-6 text-violet-600 mx-auto mb-2" />
              <p className="text-xs font-bold text-surface-text">Drop video files here</p>
              <p className="text-[10px] text-surface-muted mt-0.5">MP4, MOV, WAV up to 4K</p>
            </div>

            {/* Media Asset List */}
            <div className="space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-surface-subtle">
                Available Footage
              </span>
              {mediaLibrary.map((item) => (
                <div
                  key={item.id}
                  className="p-2.5 rounded-xl bg-surface-soft border border-surface-border hover:border-violet-300 flex items-center justify-between group transition-all"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-base">{item.thumb}</span>
                    <div className="text-left">
                      <p className="text-xs font-bold text-surface-text truncate max-w-[130px]">{item.title}</p>
                      <span className="text-[10px] text-surface-muted">{item.duration}</span>
                    </div>
                  </div>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => onAddClip({
                      id: `clip-${Date.now()}`,
                      title: item.title,
                      type: 'video',
                      startTime: 0,
                      duration: 8,
                      color: 'bg-violet-600',
                      trackIndex: 0
                    })}
                    className="!py-1 !px-2 !text-[11px]"
                  >
                    + Add
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= TAB 3: AUTO SUBTITLES ================= */}
        {activeTab === 'subtitles' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-surface-border">
              <div className="flex items-center gap-1.5">
                <Subtitles className="w-4 h-4 text-violet-600" />
                <h3 className="text-xs font-bold text-surface-text">Auto Kinetic Captions</h3>
              </div>
              <Badge variant="violet" size="sm">Whisper-v3</Badge>
            </div>

            <p className="text-xs text-surface-muted leading-relaxed">
              Transcribe dialogue automatically and render animated subtitle styles with keyword pops.
            </p>

            {/* Caption Presets */}
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-surface-muted block">
                Caption Design Style
              </label>
              {[
                { name: 'Hormozi Pop', preview: 'Yellow + Black bounce keyframe' },
                { name: 'Cyber Violet', preview: 'Violet glow with keyword underline' },
                { name: 'Clean Editorial', preview: 'Crisp white typography with drop shadow' },
                { name: 'Neon Flame', preview: 'Fuchsia pulse with fire emoji injection' },
              ].map((style) => (
                <button
                  key={style.name}
                  onClick={() => setSubStyle(style.name)}
                  className={`w-full p-3 rounded-xl text-left border transition-all ${
                    subStyle === style.name
                      ? 'bg-violet-50 text-violet-900 border-violet-400 shadow-sm'
                      : 'bg-surface-soft text-surface-text border-surface-border hover:border-violet-200'
                  }`}
                >
                  <p className="text-xs font-bold">{style.name}</p>
                  <p className="text-[10px] text-surface-muted mt-0.5">{style.preview}</p>
                </button>
              ))}
            </div>

            <Button
              variant="primary"
              size="md"
              glow
              onClick={() => onGenerateSubtitles(subStyle)}
              icon={<Zap className="w-4 h-4" />}
              className="w-full mt-4"
            >
              Generate Subtitle Layer
            </Button>
          </div>
        )}

        {/* ================= TAB 4: AUDIO & VOICEOVER ================= */}
        {activeTab === 'audio' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-surface-border">
              <h3 className="text-xs font-bold text-surface-text">AI Audio & Music Studio</h3>
              <Badge variant="purple" size="sm">Stem Split</Badge>
            </div>

            <div className="space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-surface-subtle block">
                Curated AI Tracks
              </span>
              {[
                { title: 'Cyber Cinematic Synth', mood: 'Futuristic / Tech', duration: '2:30' },
                { title: 'Lo-Fi Chill Hop Beat', mood: 'Vlog / Chill', duration: '1:45' },
                { title: 'High-Tension Trailer Pulse', mood: 'Action / Ad', duration: '1:15' },
              ].map((track) => (
                <div
                  key={track.title}
                  className="p-2.5 rounded-xl bg-surface-soft border border-surface-border flex items-center justify-between hover:border-violet-300 transition-all"
                >
                  <div>
                    <p className="text-xs font-bold text-surface-text">{track.title}</p>
                    <span className="text-[10px] text-surface-muted">{track.mood} • {track.duration}</span>
                  </div>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => onAddAudioTrack(track.title)}
                    className="!py-1 !px-2 !text-[11px]"
                  >
                    + Add
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= TAB 5: TEXT OVERLAYS ================= */}
        {activeTab === 'text' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-surface-border">
              <h3 className="text-xs font-bold text-surface-text">Kinetic Titles & Text</h3>
            </div>
            {[
              'Modern Sans Title',
              'Cyberpunk Lower Third',
              'Minimal Minimalist Callout',
              'Highlight Bubble Badge'
            ].map((txt) => (
              <button
                key={txt}
                onClick={() => onAddClip({
                  id: `clip-txt-${Date.now()}`,
                  title: txt,
                  type: 'subtitle',
                  startTime: 2,
                  duration: 5,
                  color: 'bg-amber-500',
                  trackIndex: 1,
                  text: 'New Kinetic Text Layer'
                })}
                className="w-full p-3 rounded-xl bg-surface-soft hover:bg-violet-50 text-left border border-surface-border hover:border-violet-300 text-xs font-bold text-surface-text flex items-center justify-between transition-all"
              >
                <span>{txt}</span>
                <Plus className="w-3.5 h-3.5 text-violet-600" />
              </button>
            ))}
          </div>
        )}

        {/* ================= TAB 6: EFFECTS ================= */}
        {activeTab === 'effects' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-surface-border">
              <h3 className="text-xs font-bold text-surface-text">1-Click Neural Effects</h3>
            </div>
            {[
              { name: 'AI Studio Lighting', desc: 'Adds soft rim lighting & backlight' },
              { name: 'Cinema Color Grade (Violet)', desc: 'Teal & Violet Hollywood LUT' },
              { name: 'Dynamic Parallax 3D', desc: 'Adds camera push-in and depth' },
              { name: 'Light Leak Vignette', desc: 'Organic warm lens flares' },
            ].map((eff) => (
              <button
                key={eff.name}
                onClick={() => onAddClip({
                  id: `clip-fx-${Date.now()}`,
                  title: eff.name,
                  type: 'effect',
                  startTime: 0,
                  duration: 10,
                  color: 'bg-fuchsia-500',
                  trackIndex: 3,
                  aiEnhanced: true
                })}
                className="w-full p-3 rounded-xl bg-surface-soft hover:bg-violet-50 text-left border border-surface-border hover:border-violet-300 transition-all"
              >
                <p className="text-xs font-bold text-surface-text">{eff.name}</p>
                <p className="text-[10px] text-surface-muted mt-0.5">{eff.desc}</p>
              </button>
            ))}
          </div>
        )}

        {/* ================= TAB 7: TEMPLATES ================= */}
        {activeTab === 'templates' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-surface-border">
              <h3 className="text-xs font-bold text-surface-text">Quick Blueprints</h3>
            </div>
            {[
              'Viral 30s TikTok Reel',
              'SaaS Product 4K Reveal',
              'Podcast Highlight Hook',
              'Course Chapter Intro'
            ].map((tpl) => (
              <div
                key={tpl}
                className="p-3 rounded-xl bg-surface-soft border border-surface-border flex items-center justify-between hover:border-violet-300 transition-all"
              >
                <span className="text-xs font-bold text-surface-text">{tpl}</span>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => onAddAudioTrack('Lo-Fi Master Track')}
                  className="!py-1 !px-2 !text-[11px]"
                >
                  Load
                </Button>
              </div>
            ))}
          </div>
        )}

        {/* Bottom Hardware Acceleration Info */}
        <div className="pt-4 border-t border-surface-border mt-4">
          <div className="flex items-center justify-between text-[10px] text-surface-subtle font-mono">
            <span>GPU Acceleration: Active</span>
            <span className="text-violet-600 font-bold">WebGPU 60fps</span>
          </div>
        </div>

      </div>

    </div>
  );
};
