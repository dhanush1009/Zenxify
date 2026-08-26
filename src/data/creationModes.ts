import { CreationMode } from '../types';

export const CREATION_MODES: CreationMode[] = [
  {
    id: 'text-to-video',
    title: 'Text to Video',
    subtitle: 'Neural Scene Synthesizer',
    description: 'Turn a simple prompt into a complete, cinematic, multi-scene video with natural camera pans and music.',
    iconName: 'Sparkles',
    badge: 'Zenx-v4 Model',
    gradient: 'from-violet-500/10 via-purple-500/5 to-transparent',
    colSpan: 'md:col-span-2 lg:col-span-8',
    interactiveType: 'prompt',
    demoPreview: {
      title: 'Cinematic Drone Shot at Golden Hour in Tokyo',
      metrics: '4K 60FPS • 8-Scene Storyboard',
      visualSnippet: 'Generating ultra-photorealistic lighting & camera motion...'
    }
  },
  {
    id: 'ai-video-editor',
    title: 'AI Video Editor',
    subtitle: 'Autonomous Assembly',
    description: 'Upload raw footage and let autonomous AI cut out dead air, apply B-rolls, color grade, and pace to the beat.',
    iconName: 'Film',
    badge: 'Auto Smart Cut',
    gradient: 'from-violet-500/10 via-indigo-500/5 to-transparent',
    colSpan: 'md:col-span-1 lg:col-span-4',
    interactiveType: 'timeline',
    demoPreview: {
      title: 'Podcast to 5 Viral Shorts',
      metrics: 'Cut 18m -> 59s • 94% Retention score',
      visualSnippet: 'Smart auto-reframing & viral hook detection'
    }
  },
  {
    id: 'image-to-video',
    title: 'Image to Video',
    subtitle: 'Motion Vectors & Depth',
    description: 'Animate static product shots, 3D renders, and character illustrations into high-motion cinematic sequences.',
    iconName: 'Image',
    badge: '3D Depth Flow',
    gradient: 'from-violet-500/10 via-pink-500/5 to-transparent',
    colSpan: 'md:col-span-1 lg:col-span-4',
    interactiveType: 'image',
    demoPreview: {
      title: 'Luxury Watch Commercial',
      metrics: 'Dynamic Parallax • Fluid Shimmer',
      visualSnippet: 'Depth map extrapolated from 2D master image'
    }
  },
  {
    id: 'ai-avatars',
    title: 'Photoreal AI Avatars',
    subtitle: 'Expressive Digital Humans',
    description: 'Produce high-converting talking head videos in 80+ languages without studio lights, cameras, or mic setups.',
    iconName: 'UserCheck',
    badge: 'Micro-Expressions',
    gradient: 'from-violet-500/10 via-purple-500/5 to-transparent',
    colSpan: 'md:col-span-2 lg:col-span-8',
    interactiveType: 'avatar',
    demoPreview: {
      title: 'Multilingual Product Keynote',
      metrics: '100% Lip Sync Match • Natural Gaze',
      visualSnippet: 'Synthesized in English, Spanish, Japanese & German'
    }
  },
  {
    id: 'auto-subtitles',
    title: 'Auto Subtitles & Kinetic Captions',
    subtitle: 'Hormozi & MrBeast Styled',
    description: 'Generate word-by-word animated karaoke subtitles with auto emojis, keyframe bounces, and 99.4% accuracy.',
    iconName: 'Subtitles',
    badge: '99.4% Whisper AI',
    gradient: 'from-violet-500/10 via-purple-500/5 to-transparent',
    colSpan: 'md:col-span-1 lg:col-span-6',
    interactiveType: 'subtitles',
    demoPreview: {
      title: 'Dynamic Word Pop Captions',
      metrics: 'Auto-highlight keywords • Emoji injection',
      visualSnippet: '“Transforming your workflow in seconds...”'
    }
  },
  {
    id: 'ai-voiceover',
    title: 'Ultra-Real AI Voiceover',
    subtitle: 'Emotion & Cadence Control',
    description: 'Generate studio-grade narration with emotional nuances, whispers, energetic podcast tones, and cloned voices.',
    iconName: 'Mic',
    badge: 'Studio Mastered',
    gradient: 'from-violet-500/10 via-violet-500/5 to-transparent',
    colSpan: 'md:col-span-1 lg:col-span-6',
    interactiveType: 'voiceover',
    demoPreview: {
      title: 'Natural Documentary Narrator',
      metrics: '24-bit 48kHz WAV • Zero robotic artifacts',
      visualSnippet: 'Dynamic breath insertion & tone warmth'
    }
  }
];
