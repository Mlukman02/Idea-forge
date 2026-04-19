/**
 * IdeaForge Video Studio Types
 */

export type VideoStyle = 'realistic' | 'cinematic' | 'animation-2d' | 'animation-3d' | 'avatar' | 'stock-hybrid';

export type AspectRatio = '16:9' | '9:16' | '1:1' | '2.35:1';

export type ProjectStatus = 'idle' | 'ideating' | 'scripting' | 'storyboarding' | 'generating' | 'editing' | 'rendering' | 'completed';

export interface Scene {
  id: string;
  timestamp: number; // Seconds from start
  duration: number; // Duration in seconds
  scriptChunk: string;
  visualPrompt: string;
  thumbnailUrl?: string;
  videoUrl?: string;
  status: 'pending' | 'generating' | 'completed' | 'error';
}

export interface ProjectConfig {
  idea: string;
  title: string;
  duration: number; // Total duration in seconds
  style: VideoStyle;
  aspectRatio: AspectRatio;
  language: string;
  voiceId: string;
  musicGenre: string;
  tone: string;
}

export interface Project {
  id: string;
  config: ProjectConfig;
  status: ProjectStatus;
  progress: number; // 0-100
  scenes: Scene[];
  createdAt: number;
  updatedAt: number;
}
