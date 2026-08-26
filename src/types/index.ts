export type CreationMode = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  badge?: string;
  gradient: string;
  colSpan?: string;
  interactiveType: 'prompt' | 'timeline' | 'image' | 'avatar' | 'subtitles' | 'voiceover';
  demoPreview: {
    title: string;
    metrics: string;
    visualSnippet: string;
  };
};

export type Template = {
  id: string;
  title: string;
  category: 'Social Media' | 'YouTube' | 'Marketing' | 'Podcast' | 'Product Ads' | 'Reels' | 'Education';
  duration: string;
  aspectRatio: '16:9' | '9:16' | '1:1';
  gradientBg: string;
  tags: string[];
  views: string;
  previewVideoUrl?: string;
  thumbnailPlaceholder: {
    accentColor: string;
    icon: string;
    caption: string;
  };
};

export type AIEngineTool = {
  id: string;
  name: string;
  description: string;
  category: 'Generation' | 'Enhancement' | 'Audio & Voice' | 'Smart Automation';
  status: 'Ready' | 'Real-time' | 'v3.5 Turbo';
  icon: string;
  xPos: number; // percentage in circular diagram
  yPos: number;
  featuredAction: string;
};

export type VideoClip = {
  id: string;
  title: string;
  type: 'video' | 'audio' | 'subtitle' | 'effect';
  startTime: number; // in seconds
  duration: number; // in seconds
  color: string;
  trackIndex: number;
  waveform?: number[];
  text?: string;
  thumbnailUrl?: string;
  aiEnhanced?: boolean;
};

export type AIAssistantMessage = {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
  actionTaken?: string;
  suggestedPrompts?: string[];
  appliedEdits?: {
    type: string;
    description: string;
  }[];
};
