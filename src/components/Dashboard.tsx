import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Send, 
  Mic, 
  Upload, 
  Sparkles, 
  Youtube, 
  Film, 
  GraduationCap, 
  Megaphone,
  Palette,
  FileText
} from 'lucide-react';
import { Project } from '../types';

interface DashboardProps {
  onStartProject: (project: Project) => void;
}

const TEMPLATES = [
  { id: 'youtube', label: 'YouTube Explainer', icon: Youtube, color: 'text-red-400', prompt: 'Create a 10-minute video explaining how Quantum Computing works in simple terms.' },
  { id: 'promo', label: 'Product Promo', icon: Megaphone, color: 'text-blue-400', prompt: 'Create a high-energy 30-second ad for a new sustainable sneaker brand called "EarthWalk".' },
  { id: 'course', label: 'Educational Course', icon: GraduationCap, color: 'text-emerald-400', prompt: 'Create an 8-minute module for an introduction to digital marketing course, focusing on SEO.' },
  { id: 'story', label: 'Short Documentary', icon: Film, color: 'text-purple-400', prompt: 'Create a 5-minute documentary about the history of street food in Tokyo.' },
];

export default function Dashboard({ onStartProject }: DashboardProps) {
  const [idea, setIdea] = useState('');

  const handleStart = () => {
    if (!idea.trim()) return;
    
    const newProject: Project = {
      id: Math.random().toString(36).substr(2, 9),
      config: {
        idea: idea,
        title: 'New Project',
        duration: 300,
        style: 'realistic',
        aspectRatio: '16:9',
        language: 'English',
        voiceId: 'kore',
        musicGenre: 'cinematic',
        tone: 'professional'
      },
      status: 'ideating',
      progress: 0,
      scenes: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    onStartProject(newProject);
  };

  const useTemplate = (prompt: string) => {
    setIdea(prompt);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="mt-20 text-center space-y-4 mb-14">
        <motion.h1 
          className="text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1] text-white"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Forge your <span className="text-indigo-400">vision</span> <br /> into cinematic video.
        </motion.h1>
        <motion.p 
          className="text-slate-400 text-lg max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          The all-in-one AI studio for creating full-length, professional videos from a simple prompt.
        </motion.p>
      </div>

      <div className="relative max-w-3xl mx-auto w-full">
        <div className="relative bg-black/40 border border-white/10 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-xl">
          <textarea
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            placeholder="Describe your video idea... (e.g. 'A 5-minute documentary about Tokyo street food')"
            className="w-full bg-transparent border-none focus:ring-0 text-slate-200 placeholder-slate-500 p-6 min-h-[180px] resize-none text-base leading-relaxed"
          />
          
          <div className="flex items-center justify-between p-4 bg-white/[0.02] border-t border-white/10">
            <div className="flex items-center gap-1">
              <button className="p-2.5 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-all">
                <Mic className="w-5 h-5" />
              </button>
              <button className="p-2.5 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-all">
                <Upload className="w-5 h-5" />
              </button>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleStart}
              disabled={!idea.trim()}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-lg font-bold text-sm transition-all ${
                idea.trim() 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20 hover:bg-indigo-500' 
                  : 'bg-white/5 text-slate-600 cursor-not-allowed'
              }`}
            >
              <span>Forge Vision</span>
              <Sparkles className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </div>

      <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto w-full">
        {TEMPLATES.map((template) => (
          <motion.button
            key={template.id}
            whileHover={{ y: -4, backgroundColor: 'rgba(255, 255, 255, 0.08)' }}
            onClick={() => useTemplate(template.prompt)}
            className="flex flex-col items-start p-6 rounded-2xl bg-white/5 border border-white/10 transition-all text-left group"
          >
            <div className={`p-2.5 rounded-lg bg-black/40 mb-4 group-hover:scale-110 transition-transform border border-white/5`}>
              <template.icon className={`w-5 h-5 ${template.color}`} />
            </div>
            <h3 className="font-bold text-sm mb-1 text-white">{template.label}</h3>
            <p className="text-slate-500 text-[11px] line-clamp-2 leading-snug">Quick-start with optimized prompts.</p>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
