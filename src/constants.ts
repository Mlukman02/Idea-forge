/**
 * IdeaForge Video Studio Constants
 */

import { VideoStyle, AspectRatio } from './types';

export const VIDEO_STYLES: { value: VideoStyle; label: string; description: string }[] = [
  { value: 'realistic', label: 'Realistic Live-Action', description: 'Photorealistic real-world scenes' },
  { value: 'cinematic', label: 'Cinematic Film', description: 'High-end movie aesthetic with dramatic lighting' },
  { value: 'animation-2d', label: '2D Animation', description: 'Clean, modern vector illustration style' },
  { value: 'animation-3d', label: '3D Animation', description: 'CGI characters and environments' },
  { value: 'avatar', label: 'Talking AI Avatar', description: 'Lifelike AI persona presenting your script' },
  { value: 'stock-hybrid', label: 'Stock Hybrid', description: 'Premium stock footage blended with AI visuals' },
];

export const ASPECT_RATIOS: { value: AspectRatio; label: string; icon: string }[] = [
  { value: '16:9', label: 'YouTube / Widescreen', icon: 'Monitor' },
  { value: '9:16', label: 'TikTok / Reels', icon: 'Smartphone' },
  { value: '1:1', label: 'Instagram Square', icon: 'Square' },
];

export const APP_NAME = "IdeaForge Video";
