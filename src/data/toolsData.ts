import { AIEngineTool } from '../types';

export const AI_TOOLS_DATA: AIEngineTool[] = [
  {
    id: 'tool-script',
    name: 'Script Generator',
    description: 'Writes viral hooks, video outlines, and storytelling scripts optimized for high retention.',
    category: 'Generation',
    status: 'v3.5 Turbo',
    icon: 'FileText',
    xPos: 18,
    yPos: 14,
    featuredAction: 'Generate 60s Script'
  },
  {
    id: 'tool-video-gen',
    name: 'Video Generator',
    description: 'Generates photo-realistic 4K motion sequences directly from text prompts.',
    category: 'Generation',
    status: 'Ready',
    icon: 'Sparkles',
    xPos: 50,
    yPos: 6,
    featuredAction: 'Prompt to Video'
  },
  {
    id: 'tool-ai-voice',
    name: 'AI Voice & Cloning',
    description: 'Clones voice acoustics and generates natural multi-language dubbing with emotional inflection.',
    category: 'Audio & Voice',
    status: 'Real-time',
    icon: 'Mic',
    xPos: 82,
    yPos: 14,
    featuredAction: 'Clone My Voice'
  },
  {
    id: 'tool-subtitles',
    name: 'Subtitle Generator',
    description: 'Auto-transcribes speech to synchronized karaoke captions with animated icons.',
    category: 'Smart Automation',
    status: 'Ready',
    icon: 'Subtitles',
    xPos: 92,
    yPos: 42,
    featuredAction: 'Generate Captions'
  },
  {
    id: 'tool-bg-remover',
    name: 'Background Remover',
    description: 'Segment foreground human or product with 1-click rotoscoping without green screens.',
    category: 'Enhancement',
    status: 'Real-time',
    icon: 'Eraser',
    xPos: 84,
    yPos: 76,
    featuredAction: 'Remove Video BG'
  },
  {
    id: 'tool-silence-remover',
    name: 'Silence Remover',
    description: 'Detects and strips out micro-pauses, filler words (ums, uhs), and audio dead zones.',
    category: 'Smart Automation',
    status: 'v3.5 Turbo',
    icon: 'Scissors',
    xPos: 50,
    yPos: 90,
    featuredAction: 'Cut Dead Air'
  },
  {
    id: 'tool-eye-contact',
    name: 'AI Eye Contact',
    description: 'Redirects gaze toward the camera lens in real-time even when reading scripts.',
    category: 'Enhancement',
    status: 'Real-time',
    icon: 'Eye',
    xPos: 16,
    yPos: 76,
    featuredAction: 'Fix Camera Gaze'
  },
  {
    id: 'tool-enhancer',
    name: 'Video & Audio Enhancer',
    description: 'Upscales 1080p footage to crisp 4K HDR and eliminates microphone room echo.',
    category: 'Enhancement',
    status: 'Ready',
    icon: 'Zap',
    xPos: 8,
    yPos: 42,
    featuredAction: 'Upscale to 4K'
  }
];
