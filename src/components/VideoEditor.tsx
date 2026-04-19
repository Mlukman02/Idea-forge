import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Download, 
  Share2, 
  Scissors, 
  Type, 
  Music, 
  Image as ImageIcon,
  ChevronLeft,
  Volume2,
  Maximize2,
  Settings2,
  Video,
  Plus
} from 'lucide-react';
import { Project, Scene } from '../types';

interface VideoEditorProps {
  project: Project;
  onExport: () => void;
  onBack: () => void;
}

export default function VideoEditor({ project, onExport, onBack }: VideoEditorProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [activeSceneIdx, setActiveSceneIdx] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) videoRef.current.pause();
      else videoRef.current.play();
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
      // Find active scene based on time
      const totalTime = videoRef.current.duration;
      const progress = videoRef.current.currentTime / totalTime;
      // In a real app we'd map time to scene ID
    }
  };

  return (
    <div className="h-full flex flex-col bg-[#09090B]">
      <div className="flex-1 flex overflow-hidden">
        {/* Left Toolbar (Design has this on the left/top) */}
        <aside className="w-16 flex-shrink-0 flex flex-col items-center py-6 gap-6 sleek-aside">
          <button className="p-2.5 bg-indigo-600 text-white rounded-xl shadow-lg shadow-indigo-600/20">
             <Video className="w-5 h-5" />
          </button>
          <button className="p-2.5 text-slate-500 hover:text-slate-200 transition-colors">
             <Type className="w-5 h-5" />
          </button>
          <button className="p-2.5 text-slate-500 hover:text-slate-200 transition-colors">
             <Music className="w-5 h-5" />
          </button>
          <button className="p-2.5 text-slate-500 hover:text-slate-200 transition-colors">
             <ImageIcon className="w-5 h-5" />
          </button>
          <div className="flex-1" />
          <button className="p-2.5 text-slate-500 hover:text-slate-200 transition-colors">
             <Settings2 className="w-5 h-5" />
          </button>
        </aside>

        {/* Main Editor Core */}
        <div className="flex-1 flex flex-col min-w-0 bg-black/40 relative">
          <div className="flex-1 flex items-center justify-center p-12 bg-[radial-gradient(circle_at_center,_rgba(99,102,241,0.03)_0%,_transparent_70%)]">
            <div className={`relative sleek-card shadow-2xl group ${
              project.config.aspectRatio === '16:9' ? 'aspect-video w-full max-w-5xl' : 
              project.config.aspectRatio === '9:16' ? 'aspect-[9/16] h-full max-h-[600px]' : 
              'aspect-square w-full max-w-xl'
            }`}>
              <video 
                ref={videoRef}
                onTimeUpdate={handleTimeUpdate}
                src={project.scenes[activeSceneIdx]?.videoUrl}
                className="w-full h-full object-cover"
                poster={project.scenes[activeSceneIdx]?.thumbnailUrl}
              />
              
              {/* Floating Overlay Controls */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none group-focus-within:opacity-100">
                <button 
                  onClick={togglePlay}
                  className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 transition-transform pointer-events-auto"
                >
                  {isPlaying ? <Pause className="w-8 h-8 fill-current" /> : <Play className="w-8 h-8 fill-current translate-x-0.5" />}
                </button>
              </div>

              {/* HUD Bar */}
              <div className="absolute bottom-4 inset-x-4 p-3 bg-black/60 backdrop-blur-xl rounded-xl border border-white/10 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                <div className="flex items-center gap-4 px-2">
                   <button onClick={togglePlay} className="text-white hover:text-indigo-400 transition-colors">
                     {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
                   </button>
                   <div className="h-4 w-px bg-white/10" />
                   <span className="text-[10px] font-mono font-bold text-slate-300">
                     {Math.floor(currentTime / 60)}:{Math.floor(currentTime % 60).toString().padStart(2, '0')} <span className="text-slate-600 mx-1">/</span> {Math.floor(project.config.duration / 60)}:{Math.floor(project.config.duration % 60).toString().padStart(2, '0')}
                   </span>
                </div>
                <div className="flex items-center gap-3 pr-2">
                   <button className="text-slate-400 hover:text-white transition-colors"><Volume2 className="w-4 h-4" /></button>
                   <button className="text-slate-400 hover:text-white transition-colors"><Maximize2 className="w-4 h-4" /></button>
                </div>
              </div>
            </div>
          </div>
          
          {/* Timeline */}
          <div className="h-64 flex-shrink-0 bg-black/60 border-t border-white/10 flex flex-col">
             <div className="p-4 border-b border-white/5 flex items-center justify-between px-6 bg-white/[0.02]">
                <div className="flex items-center gap-4">
                  <span className="sleek-label mb-0">Sequence Timeline</span>
                  <div className="h-3 w-px bg-white/10" />
                  <span className="text-[10px] text-indigo-400 font-bold tracking-tight">{project.scenes.length} Clusters Verified</span>
                </div>
                <div className="flex gap-1">
                  <button className="p-1.5 rounded-md hover:bg-white/5 text-slate-500 hover:text-white transition-all"><RotateCcw className="w-3.5 h-3.5" /></button>
                  <button className="p-1.5 rounded-md hover:bg-white/5 text-slate-500 hover:text-white transition-all"><Scissors className="w-3.5 h-3.5" /></button>
                </div>
             </div>

             <div className="flex-1 overflow-x-auto timeline-scrollbar p-6 bg-black/[0.05]">
               <div className="inline-flex h-full gap-3">
                 {project.scenes.map((scene, idx) => (
                   <motion.button
                    key={scene.id}
                    onClick={() => setActiveSceneIdx(idx)}
                    whileHover={{ y: -2 }}
                    className={`relative flex-shrink-0 w-56 aspect-video rounded-xl border-2 transition-all overflow-hidden group ${
                      activeSceneIdx === idx ? 'border-indigo-600 shadow-lg shadow-indigo-500/20' : 'border-white/5 hover:border-white/10'
                    }`}
                   >
                     <img 
                       src={scene.thumbnailUrl} 
                       className={`w-full h-full object-cover transition-all duration-500 ${activeSceneIdx === idx ? 'scale-105 opacity-100' : 'opacity-60 grayscale group-hover:grayscale-0 group-hover:opacity-80'}`} 
                       referrerPolicy="no-referrer"
                       alt={`Scene ${idx + 1}`}
                     />
                     <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col items-start">
                       <span className="text-[8px] font-black text-indigo-400 uppercase tracking-tighter mb-0.5">S{idx + 1} • {scene.duration}s</span>
                       <p className="text-[9px] font-bold text-white line-clamp-1 uppercase tracking-tight">{scene.scriptChunk}</p>
                     </div>
                     {activeSceneIdx === idx && (
                       <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-indigo-500 shadow-lg shadow-indigo-500" />
                     )}
                   </motion.button>
                 ))}
                 
                 <button className="flex-shrink-0 w-24 aspect-video border-2 border-dashed border-white/10 rounded-xl flex flex-col items-center justify-center gap-1.5 text-slate-600 hover:text-slate-400 hover:border-white/20 transition-all bg-white/[0.01]">
                    <Plus className="w-4 h-4" />
                    <span className="text-[8px] font-bold uppercase tracking-widest">Append</span>
                 </button>
               </div>
             </div>

             <div className="px-6 pb-2">
                <div className="h-1 relative w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    className="absolute left-0 top-0 bottom-0 bg-indigo-500 w-0.5 z-10"
                    animate={{ left: `${(currentTime / project.config.duration) * 100}%` }}
                  />
                  <div className="h-full bg-indigo-600/30" style={{ width: `${(currentTime / project.config.duration) * 100}%` }} />
                </div>
             </div>
          </div>
        </div>

        {/* Right Info Panel */}
        <aside className="w-64 border-l border-white/10 flex flex-col h-full sleek-aside">
          <div className="p-4 border-b border-white/10 flex items-center gap-4">
            <button className="text-[10px] font-bold uppercase tracking-widest text-indigo-400 border-b-2 border-indigo-400 pb-1">Context</button>
            <button className="text-[10px] font-bold uppercase tracking-widest text-slate-500 pb-1">Audio</button>
          </div>
          <div className="flex-1 p-5 space-y-6 overflow-auto">
            <div className="space-y-3">
              <label className="sleek-label">Active Scene Script</label>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-[11px] text-slate-400 leading-relaxed italic">
                {project.scenes[activeSceneIdx]?.scriptChunk}
              </div>
            </div>
            <div className="space-y-3">
              <label className="sleek-label">Visual Synthesis Engine</label>
              <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
                <p className="text-[10px] font-bold text-indigo-200">Veo 3.1 Neural Gen</p>
                <p className="text-[9px] text-indigo-400/70 mt-0.5">High Performance • Motion Optimized</p>
              </div>
            </div>
            <div className="space-y-3">
              <label className="sleek-label">Scene Parameters</label>
              <div className="grid grid-cols-1 gap-2">
                {[
                  { label: 'Motion Score', value: 'High' },
                  { label: 'Fluidity', value: '0.84' },
                  { label: 'Coherence', value: '98.2%' }
                ].map(stat => (
                  <div key={stat.label} className="flex justify-between items-center text-[10px] p-2 bg-white/[0.02] rounded-lg border border-white/5">
                    <span className="text-slate-500">{stat.label}</span>
                    <span className="text-white font-mono font-bold">{stat.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="p-4 border-t border-white/10">
            <button className="sleek-btn-primary w-full py-2.5">
              Refine Selected Scene
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
