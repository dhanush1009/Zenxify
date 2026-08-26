import { Template } from '../types';

export const TEMPLATES_DATA: Template[] = [
  {
    id: 'tpl-1',
    title: 'Futuristic AI SaaS Launch',
    category: 'Product Ads',
    duration: '0:30',
    aspectRatio: '16:9',
    gradientBg: 'from-violet-900 via-indigo-950 to-purple-900',
    tags: ['SaaS', '3D Tech', 'High Conversion'],
    views: '48.2k used',
    thumbnailPlaceholder: {
      accentColor: '#8B5CF6',
      icon: 'Rocket',
      caption: 'Next-Gen Product Reveal'
    }
  },
  {
    id: 'tpl-2',
    title: 'Viral Podcast Snippet Hook',
    category: 'Podcast',
    duration: '0:45',
    aspectRatio: '9:16',
    gradientBg: 'from-purple-900 via-violet-950 to-slate-900',
    tags: ['Reels', 'Kinetic Captions', 'Speaker Split'],
    views: '124.9k used',
    thumbnailPlaceholder: {
      accentColor: '#A78BFA',
      icon: 'Headphones',
      caption: 'Auto-Highlight Hook'
    }
  },
  {
    id: 'tpl-3',
    title: 'Luxury E-Commerce Product Spotlight',
    category: 'Marketing',
    duration: '0:15',
    aspectRatio: '1:1',
    gradientBg: 'from-violet-950 via-zinc-900 to-purple-950',
    tags: ['Parallax', 'Clean Minimal', 'Luxury'],
    views: '32.1k used',
    thumbnailPlaceholder: {
      accentColor: '#C4B5FD',
      icon: 'ShoppingBag',
      caption: '3D Studio Lighting'
    }
  },
  {
    id: 'tpl-4',
    title: 'AI Avatar Executive Briefing',
    category: 'Education',
    duration: '1:00',
    aspectRatio: '16:9',
    gradientBg: 'from-indigo-900 via-violet-900 to-black',
    tags: ['Avatar', 'Keynote', 'Corporate'],
    views: '19.4k used',
    thumbnailPlaceholder: {
      accentColor: '#7C3AED',
      icon: 'UserCheck',
      caption: 'Photoreal Presenter'
    }
  },
  {
    id: 'tpl-5',
    title: 'Dynamic TikTok / Reels Trending Beat',
    category: 'Reels',
    duration: '0:20',
    aspectRatio: '9:16',
    gradientBg: 'from-fuchsia-950 via-purple-950 to-violet-950',
    tags: ['Fast Paced', 'Beat Sync', 'Sound FX'],
    views: '210.5k used',
    thumbnailPlaceholder: {
      accentColor: '#DDD6FE',
      icon: 'Flame',
      caption: 'Viral Music Sync'
    }
  },
  {
    id: 'tpl-6',
    title: 'YouTube Tech Review Intro',
    category: 'YouTube',
    duration: '0:10',
    aspectRatio: '16:9',
    gradientBg: 'from-violet-900 via-slate-900 to-purple-900',
    tags: ['Opener', 'Lower Thirds', 'Glow Glitch'],
    views: '89.7k used',
    thumbnailPlaceholder: {
      accentColor: '#8B5CF6',
      icon: 'Tv',
      caption: 'Cinematic Title Card'
    }
  },
  {
    id: 'tpl-7',
    title: 'Masterclass Course Chapter Intro',
    category: 'Education',
    duration: '0:25',
    aspectRatio: '16:9',
    gradientBg: 'from-purple-950 via-indigo-950 to-violet-950',
    tags: ['Clean UI', 'Typography', 'Chivron Flow'],
    views: '15.3k used',
    thumbnailPlaceholder: {
      accentColor: '#A78BFA',
      icon: 'BookOpen',
      caption: 'Structured Learning'
    }
  },
  {
    id: 'tpl-8',
    title: 'Instagram Carousel Video Ad',
    category: 'Social Media',
    duration: '0:30',
    aspectRatio: '1:1',
    gradientBg: 'from-violet-900 via-purple-900 to-zinc-900',
    tags: ['Carousel', 'Swipe Up', 'CTA Focus'],
    views: '64.0k used',
    thumbnailPlaceholder: {
      accentColor: '#C4B5FD',
      icon: 'Share2',
      caption: 'Multi-Slide Video'
    }
  }
];

export const TEMPLATE_CATEGORIES = [
  'All Templates',
  'Social Media',
  'YouTube',
  'Marketing',
  'Podcast',
  'Product Ads',
  'Reels',
  'Education'
] as const;
