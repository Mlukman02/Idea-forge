import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  ChevronRight, 
  ChevronLeft, 
  Info,
  Clock,
  Languages,
  Mic2,
  Music,
  Check
} from 'lucide-react';
import { Project } from '../types';
import { VIDEO_STYLES, ASPECT_RATIOS } from '../constants';
import { GeminiService } from '../services/geminiService';

interface ProjectConfigFormProps {
  project: Project;
  onComplete: (project: Project) => void;
  onCancel: () => void;
}

export default function ProjectConfigForm({ project, onComplete, onCancel }: ProjectConfigFormProps) {
  const [config, setConfig] = useState(project.config);
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  const handleEnhance = async () => {
    setIsEnhancing(true);
    try {
      const suggested = await GeminiService.refineIdea(config.idea);
      setConfig(prev => ({
        ...prev,
        ...suggested,
        title: suggested.title || prev.title,
        tone: suggested.tone || prev.tone,
      }));
    } catch (e) {
      console.error(e);
    } finally {
      setIsEnhancing(false);
    }
  };

  const steps = [
    { id: 1, label: 'Style & Canvas' },
    { id: 2, label: 'Voice & Audio' },
    { id: 3, label: 'Review' }
  ];

  const handleFinish = () => {
    onComplete({
      ...project,
      config,
      status: 'scripting'
    });
  };

  return (
    <div className="bg-black/20 border border-white/10 rounded-2xl overflow-hidden shadow-2xl backdrop-blur-xl">
      {/* Header */}
      <div className="p-8 border-b border-white/10 bg-white/[0.02] flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-white">Configure Studio</h2>
          <div className="flex items-center gap-4">
            {steps.map((step) => (
              <div key={step.id} className="flex items-center gap-2">
                <div className={`w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-bold ${
                  currentStep >= step.id ? 'bg-indigo-600 text-white' : 'bg-white/10 text-slate-500'
                }`}>
                  {currentStep > step.id ? <Check className="w-3 h-3" /> : step.id}
                </div>
                <span className={`text-[11px] font-bold uppercase tracking-wider ${currentStep >= step.id ? 'text-white' : 'text-slate-500'}`}>
                  {step.label}
                </span>
                {step.id !== 3 && <div className="w-6 h-px bg-white/10" />}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="p-8">
        <AnimatePresence mode="wait">
          {currentStep === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="sleek-label">Video Concept & Blueprint</label>
                  <button 
                    onClick={handleEnhance}
                    disabled={isEnhancing}
                    className="flex items-center gap-2 text-[10px] font-bold text-indigo-400 hover:text-indigo-300 transition-colors uppercase tracking-widest"
                  >
                    <Sparkles className={`w-3 h-3 ${isEnhancing ? 'animate-spin' : ''}`} />
                    {isEnhancing ? 'Gemini is Thinking...' : 'AI Enhance Proposal'}
                  </button>
                </div>
                <textarea 
                  value={config.idea}
                  onChange={(e) => setConfig({ ...config, idea: e.target.value })}
                  className="sleek-input w-full min-h-[120px] leading-relaxed"
                />
              </div>

              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-4">
                  <label className="sleek-label flex items-center gap-2">
                    Visual Preset <Info className="w-3 h-3 text-slate-600" />
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {VIDEO_STYLES.map((style) => (
                      <button
                        key={style.value}
                        onClick={() => setConfig({ ...config, style: style.value })}
                        className={`p-3 rounded-xl border text-left transition-all ${
                          config.style === style.value 
                            ? 'bg-indigo-500/20 border-indigo-500/50' 
                            : 'bg-white/5 border-white/10 hover:bg-white/10'
                        }`}
                      >
                        <p className={`text-xs font-bold mb-1 ${config.style === style.value ? 'text-white' : 'text-slate-300'}`}>{style.label}</p>
                        <p className="text-[10px] text-slate-500 leading-tight">{style.description}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="space-y-4">
                    <label className="sleek-label flex items-center gap-2">
                      Canvas Aspect Ratio
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {ASPECT_RATIOS.map((ratio) => (
                        <button
                          key={ratio.value}
                          onClick={() => setConfig({ ...config, aspectRatio: ratio.value })}
                          className={`aspect-square flex flex-col items-center justify-center gap-2 rounded-xl border transition-all ${
                            config.aspectRatio === ratio.value 
                              ? 'bg-indigo-500/20 border-indigo-500/30' 
                              : 'bg-white/5 border-white/10 hover:bg-white/10'
                          }`}
                        >
                          <div className={`border-2 border-current rounded-sm ${
                            ratio.value === '16:9' ? 'w-8 h-4.5' : 
                            ratio.value === '9:16' ? 'w-4 h-7' : 'w-6 h-6'
                          } ${config.aspectRatio === ratio.value ? 'text-indigo-400' : 'text-slate-600'}`} />
                          <span className={`text-[10px] font-bold ${config.aspectRatio === ratio.value ? 'text-white' : 'text-slate-500'}`}>
                            {ratio.value}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="sleek-label flex items-center gap-2">
                      Target Duration
                    </label>
                    <div className="flex items-center gap-4">
                      <input 
                        type="range" 
                        min="30" 
                        max="900" 
                        step="30"
                        value={config.duration}
                        onChange={(e) => setConfig({ ...config, duration: parseInt(e.target.value) })}
                        className="flex-1 accent-indigo-500"
                      />
                      <span className="text-white font-mono font-bold text-sm w-16 text-right">
                        {Math.floor(config.duration / 60)}:{Math.floor(config.duration % 60).toString().padStart(2, '0')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {currentStep === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="space-y-3">
                    <label className="sleek-label flex items-center gap-2">
                       Narrative Language
                    </label>
                    <select 
                      className="sleek-input w-full"
                      value={config.language}
                      onChange={(e) => setConfig({ ...config, language: e.target.value })}
                    >
                      <option value="English">English (US)</option>
                      <option value="British">English (UK)</option>
                      <option value="Spanish">Spanish</option>
                      <option value="French">French</option>
                      <option value="German">German</option>
                      <option value="Japanese">Japanese</option>
                    </select>
                  </div>

                  <div className="space-y-3">
                    <label className="sleek-label flex items-center gap-2">
                        AI Voice Persona
                    </label>
                    <div className="grid grid-cols-1 gap-2">
                      {['Kore (Cheerful)', 'Puck (Professional)', 'Zephyr (Deep)', 'Fenrir (Narrative)'].map((voice) => (
                        <button
                          key={voice}
                          onClick={() => setConfig({ ...config, voiceId: voice.split(' ')[0].toLowerCase() })}
                          className={`p-3 rounded-xl border text-left flex items-center justify-between transition-all ${
                            config.voiceId === voice.split(' ')[0].toLowerCase()
                              ? 'bg-indigo-500/20 border-indigo-500/50'
                              : 'bg-white/5 border-white/10'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-[10px] font-bold text-slate-400">
                              {voice.substring(0, 1)}
                            </div>
                            <div>
                              <p className={`text-xs font-bold ${config.voiceId === voice.split(' ')[0].toLowerCase() ? 'text-white' : 'text-slate-300'}`}>{voice}</p>
                              <p className="text-[10px] text-slate-500">Multimodal Neural TTS</p>
                            </div>
                          </div>
                          {config.voiceId === voice.split(' ')[0].toLowerCase() && <Check className="w-4 h-4 text-indigo-400" />}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="space-y-3">
                    <label className="sleek-label">Music Atmosphere</label>
                    <div className="grid grid-cols-2 gap-2">
                      {['Cinematic', 'Upbeat', 'Ambient', 'Dramatic', 'Corporate', 'Lo-Fi'].map((genre) => (
                        <button
                          key={genre}
                          onClick={() => setConfig({ ...config, musicGenre: genre.toLowerCase() })}
                          className={`p-3 rounded-xl border text-center transition-all ${
                            config.musicGenre === genre.toLowerCase()
                              ? 'bg-indigo-500/20 border-indigo-500/50 text-white'
                              : 'bg-white/5 border-white/10 text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          <span className="text-xs font-bold">{genre}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="sleek-label">Content Tone</label>
                    <select 
                      className="sleek-input w-full"
                      value={config.tone}
                      onChange={(e) => setConfig({ ...config, tone: e.target.value })}
                    >
                      <option value="professional">Professional & Educational</option>
                      <option value="casual">Casual & Conversational</option>
                      <option value="dramatic">Dramatic & Epic</option>
                      <option value="humorous">Humorous & Playful</option>
                    </select>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {currentStep === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <div className="bg-white/5 rounded-2xl p-8 border border-white/10 space-y-8">
                <div className="grid grid-cols-3 gap-8">
                  <div className="space-y-1">
                    <p className="sleek-label">Total Duration</p>
                    <p className="text-2xl font-bold text-white">{Math.floor(config.duration / 60)}m {config.duration % 60}s</p>
                  </div>
                  <div className="space-y-1">
                    <p className="sleek-label">Scene Breakdown</p>
                    <p className="text-2xl font-bold text-white">{Math.ceil(config.duration / 6)} Scenes</p>
                  </div>
                  <div className="space-y-1">
                    <p className="sleek-label">Estimated Cost</p>
                    <p className="text-2xl font-bold text-indigo-400">{Math.ceil(config.duration / 2)} <span className="text-xs text-slate-500 uppercase tracking-widest">Credits</span></p>
                  </div>
                </div>

                <div className="pt-8 border-t border-white/10 grid grid-cols-2 gap-12">
                  <div className="space-y-4">
                    <p className="sleek-label">Technical Configuration</p>
                    <div className="space-y-3">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-500">Output Resolution</span>
                        <span className="text-white font-medium">4K Premium</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-500">Aspect Ratio</span>
                        <span className="text-white font-medium">{config.aspectRatio}</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-500">Synthesis Engine</span>
                        <span className="text-indigo-400 font-bold">Veo 3.1 & Luma</span>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <p className="sleek-label">Final Blueprint Summary</p>
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-400 italic leading-relaxed line-clamp-4">
                      {config.idea}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer Navigation */}
      <div className="p-8 border-t border-white/10 bg-white/[0.02] flex justify-between">
        <button
          onClick={() => setCurrentStep(prev => Math.max(1, prev - 1))}
          disabled={currentStep === 1}
          className={`flex items-center gap-2 p-2 rounded-lg text-sm font-bold transition-all ${
            currentStep === 1 ? 'opacity-0 pointer-events-none' : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
          Back
        </button>

        {currentStep < 3 ? (
          <button
            onClick={() => setCurrentStep(prev => prev + 1)}
            className="flex items-center gap-2 bg-white text-black px-8 py-2.5 rounded-lg text-sm font-bold hover:bg-slate-200 transition-all shadow-xl"
          >
            Continue
            <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={handleFinish}
            className="sleek-btn-primary px-10 py-3 text-base"
          >
            Forge Final Video
            <Sparkles className="w-4 h-4 ml-2" />
          </button>
        )}
      </div>
    </div>
  );
}
