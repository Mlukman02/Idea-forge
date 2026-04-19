import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, 
  Layers, 
  Video, 
  Music, 
  CheckCircle2, 
  Loader2, 
  AlertCircle,
  Sparkles
} from 'lucide-react';
import { Project, ProjectStatus, Scene } from '../types';
import { GeminiService } from '../services/geminiService';

interface GenerationProgressProps {
  project: Project;
  status: ProjectStatus;
  onStatusChange: (status: ProjectStatus) => void;
  onComplete: (project: Project) => void;
}

const STEPS = [
  { id: 'scripting', label: 'Drafting Script', icon: FileText, description: 'LLM is writing the full narrative and scene directions.' },
  { id: 'storyboarding', label: 'Creating Storyboard', icon: Layers, description: 'Breaking down the script into visual scene descriptions.' },
  { id: 'generating', label: 'Visual Synthesis', icon: Video, description: 'Synthesizing cinematic clips from text prompts using Veo 3.1.' },
  // { id: 'audio', label: 'Voice & Music', icon: Music, description: 'Generating AI voiceover and matching background score.' },
];

export default function GenerationProgress({ project, status, onStatusChange, onComplete }: GenerationProgressProps) {
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const [log, setLog] = useState<string[]>(['Initializing pipeline...']);

  useEffect(() => {
    // Pipeline Simulation
    const runPipeline = async () => {
      // 1. Scripting
      setCurrentStepIdx(0);
      setLog(prev => [...prev, 'Analyzing idea with Gemini 3.1 Pro...']);
      
      try {
        const { script, scenes } = await GeminiService.generateScriptAndStoryboards(project.config);
        
        onStatusChange('storyboarding');
        setCurrentStepIdx(1);
        setLog(prev => [...prev, 'Script refined successfully.', 'Generating storyboard frames...']);
        
        await new Promise(r => setTimeout(r, 2000));
        
        onStatusChange('generating');
        setCurrentStepIdx(2);
        setLog(prev => [...prev, 'Storyboard complete.', `Beginning synthesis of ${scenes.length} scenes...`]);

        // Mock scene generation progress
        const updatedScenes: Scene[] = scenes.map((s, i) => ({
          ...s,
          id: `scene-${i}`,
          status: 'pending',
          thumbnailUrl: `https://picsum.photos/seed/${project.id}${i}/480/270`,
        })) as Scene[];

        for (let i = 0; i < updatedScenes.length; i++) {
          setProgress(Math.round(((i + 1) / updatedScenes.length) * 100));
          setLog(prev => [...prev, `Synthesizing Scene ${i + 1}/${updatedScenes.length}...`]);
          await new Promise(r => setTimeout(r, 1000 + Math.random() * 2000));
          updatedScenes[i].status = 'completed';
          updatedScenes[i].videoUrl = 'https://www.w3schools.com/html/mov_bbb.mp4'; // Placeholder
        }

        setLog(prev => [...prev, 'Finalizing video composite...', 'Exporting to studio editor.']);
        await new Promise(r => setTimeout(r, 1500));

        onComplete({
          ...project,
          scenes: updatedScenes,
          progress: 100,
          status: 'editing'
        });

      } catch (e) {
        setLog(prev => [...prev, 'CRITICAL ERROR: Failed to synthesize. Connection lost.']);
        console.error(e);
      }
    };

    runPipeline();
  }, []);

  return (
    <div className="max-w-4xl w-full mx-auto">
      <div className="text-center mb-16 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-bold uppercase tracking-widest">
          <Sparkles className="w-3 h-3" />
          Neural Synthesis Engine v3.1
        </div>
        <h2 className="text-4xl font-extrabold text-white tracking-tight">Forging Realities</h2>
        <p className="text-slate-400 max-w-lg mx-auto">Gemini 3.1 & Veo are weaving your narrative into cinematic visual sequences.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Stages */}
        <div className="space-y-3">
          {STEPS.map((step, idx) => {
            const isActive = currentStepIdx === idx;
            const isCompleted = currentStepIdx > idx;
            
            return (
              <div 
                key={step.id} 
                className={`p-5 rounded-2xl border transition-all duration-500 ${
                  isActive 
                    ? 'bg-indigo-600/10 border-indigo-500/50 shadow-2xl shadow-indigo-500/10' 
                    : isCompleted 
                      ? 'bg-white/[0.02] border-indigo-500/20' 
                      : 'bg-white/[0.01] border-white/5 opacity-50'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center ${
                    isActive ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/40' : isCompleted ? 'bg-indigo-500/20 text-indigo-400' : 'bg-white/5 text-slate-500'
                  }`}>
                    {isActive ? <Loader2 className="w-5 h-5 animate-spin" /> : isCompleted ? <CheckCircle2 className="w-5 h-5" /> : <step.icon className="w-5 h-5" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center mb-0.5">
                      <h3 className="font-bold text-sm text-white">{step.label}</h3>
                      {isActive && <span className="text-[9px] font-black text-indigo-400 tracking-tighter animate-pulse uppercase">Active</span>}
                    </div>
                    <p className={`text-[11px] leading-snug truncate ${isActive ? 'text-slate-300 font-medium' : 'text-slate-500 font-normal'}`}>
                      {step.description}
                    </p>
                    
                    {isActive && (
                      <div className="mt-3 h-1 w-full bg-indigo-500/20 rounded-full overflow-hidden relative">
                        <motion.div 
                          className="absolute inset-0 bg-indigo-500"
                          animate={{ left: ['-100%', '100%'] }}
                          transition={{ repeat: Infinity, duration: 1.2, ease: 'linear' }}
                          style={{ width: '50%' }}
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Logs & Terminal */}
        <div className="flex flex-col bg-black/40 border border-white/10 rounded-2xl overflow-hidden shadow-2xl backdrop-blur-xl h-full min-h-[440px]">
          <div className="p-4 border-b border-white/10 flex items-center justify-between bg-white/[0.04]">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
              <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
              <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
            </div>
            <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
              System Flux Logs
            </span>
          </div>
          <div className="flex-1 p-6 font-mono text-[10px] space-y-2 overflow-auto scrollbar-hide">
             {log.map((line, i) => (
               <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className={line.includes('ERROR') ? 'text-red-400' : line.includes('...') ? 'text-slate-500' : 'text-indigo-300'}
               >
                 <span className="text-slate-700 mr-2 opacity-50 font-medium">#{i.toString().padStart(3, '0')}</span>
                 <span className="text-slate-600 mr-2">[{new Date().toLocaleTimeString([], { hour12: false, second: '2-digit' })}]</span>
                 {line}
               </motion.div>
             ))}
             {currentStepIdx === 2 && (
               <div className="pt-6 mt-6 border-t border-white/5 bg-white/[0.01] -mx-6 p-6">
                 <div className="flex justify-between items-center mb-3">
                   <span className="text-slate-500 uppercase text-[9px] font-black tracking-widest">Composite Frame Rendering</span>
                   <span className="text-indigo-400 font-bold font-mono text-sm">{progress}%</span>
                 </div>
                 <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                   <motion.div 
                    className="h-full bg-gradient-to-r from-indigo-600 to-purple-600"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                   />
                 </div>
                 <p className="text-[9px] text-slate-600 mt-2 italic">Synthesizing 4K Neural Radiance Field clips...</p>
               </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
}
