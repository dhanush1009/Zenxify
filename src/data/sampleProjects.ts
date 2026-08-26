import { VideoClip } from '../types';

export const INITIAL_STUDIO_CLIPS: VideoClip[] = [
  {
    id: 'clip-video-1',
    title: 'A-Roll: Creator Intro Hook',
    type: 'video',
    startTime: 0,
    duration: 8,
    color: 'bg-violet-600',
    trackIndex: 0,
    thumbnailUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    aiEnhanced: true
  },
  {
    id: 'clip-video-2',
    title: 'B-Roll: 3D Product Kinetic Spin',
    type: 'video',
    startTime: 8,
    duration: 10,
    color: 'bg-violet-500',
    trackIndex: 0,
    thumbnailUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80',
    aiEnhanced: true
  },
  {
    id: 'clip-video-3',
    title: 'A-Roll: Feature Breakdown & CTA',
    type: 'video',
    startTime: 18,
    duration: 12,
    color: 'bg-violet-700',
    trackIndex: 0,
    thumbnailUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    aiEnhanced: false
  },
  {
    id: 'clip-sub-1',
    title: '“Create videos 10x faster...”',
    type: 'subtitle',
    startTime: 0.5,
    duration: 7,
    color: 'bg-amber-500',
    trackIndex: 1,
    text: 'Create videos 10x faster with Zenxify AI'
  },
  {
    id: 'clip-sub-2',
    title: '“Autonomous cuts & dynamic 3D...”',
    type: 'subtitle',
    startTime: 8.5,
    duration: 9,
    color: 'bg-amber-500',
    trackIndex: 1,
    text: 'Autonomous cuts & dynamic 3D motion'
  },
  {
    id: 'clip-sub-3',
    title: '“Try it free today!”',
    type: 'subtitle',
    startTime: 18.5,
    duration: 10,
    color: 'bg-amber-500',
    trackIndex: 1,
    text: 'Start creating for free today at Zenxify.ai'
  },
  {
    id: 'clip-audio-1',
    title: 'Upbeat Lo-Fi Cinematic Synth (AI Mastered)',
    type: 'audio',
    startTime: 0,
    duration: 30,
    color: 'bg-purple-600',
    trackIndex: 2,
    waveform: [15, 30, 45, 60, 80, 65, 90, 75, 40, 60, 95, 85, 70, 45, 30, 50, 75, 90, 100, 80, 60, 45, 70, 85, 90, 65, 50, 40, 20, 10]
  },
  {
    id: 'clip-effect-1',
    title: 'Glow Vignette & Light Leak',
    type: 'effect',
    startTime: 6,
    duration: 14,
    color: 'bg-fuchsia-500',
    trackIndex: 3,
    aiEnhanced: true
  }
];
