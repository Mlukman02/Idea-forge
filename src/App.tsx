import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Video, 
  Layers, 
  Settings, 
  BarChart3, 
  HelpCircle, 
  Plus, 
  Search,
  LayoutDashboard,
  FolderOpen,
  Bell,
  User
} from 'lucide-react';
import Dashboard from './components/Dashboard';
import ProjectConfigForm from './components/ProjectConfigForm';
import GenerationProgress from './components/GenerationProgress';
import VideoEditor from './components/VideoEditor';
import { Project, ProjectStatus } from './types';
import { APP_NAME } from './constants';

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'projects' | 'templates' | 'settings'>('dashboard');
  const [currentProject, setCurrentProject] = useState<Project | null>(null);
  const [status, setStatus] = useState<ProjectStatus>('idle');

  const handleStartProject = (project: Project) => {
    setCurrentProject(project);
    setStatus('ideating');
  };

  const handleConfigComplete = (updatedProject: Project) => {
    setCurrentProject(updatedProject);
    setStatus('scripting');
  };

  const handleGenerationComplete = (updatedProject: Project) => {
    setCurrentProject(updatedProject);
    setStatus('editing');
  };

  const menuItems = [
    { id: 'dashboard', label: 'Create', icon: Sparkles },
    { id: 'projects', label: 'My Projects', icon: FolderOpen },
    { id: 'templates', label: 'Templates', icon: Layers },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-[#09090B] text-slate-200 selection:bg-indigo-500/30 font-sans">
      {/* Sidebar */}
      <aside className="w-72 flex-shrink-0 flex flex-col border-r border-white/10 bg-black/20 overflow-hidden">
        <div className="h-14 flex items-center px-6 border-b border-white/10 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Video className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight text-white">IdeaForge<span className="text-indigo-400">Video</span></span>
          </div>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeTab === item.id 
                  ? 'bg-indigo-600/10 text-indigo-400' 
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <item.icon className={`w-4 h-4 ${activeTab === item.id ? 'text-indigo-400' : ''}`} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-5 border-t border-white/10">
          <div className="bg-gradient-to-r from-indigo-500/10 to-transparent p-4 rounded-xl border border-indigo-500/20">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs text-indigo-300">Credits Remaining</span>
              <span className="text-xs font-bold text-white">840</span>
            </div>
            <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
              <div className="h-full bg-indigo-500 rounded-full" style={{ width: '84%' }} />
            </div>
            <button className="w-full mt-4 py-2 text-xs font-bold bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors border border-white/10">
              Upgrade
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {/* Top Header */}
        <header className="h-14 flex-shrink-0 border-b border-white/10 flex items-center justify-between px-6 bg-black/40 backdrop-blur-md">
          <div className="flex items-center gap-4">
            {status !== 'idle' && (
              <div className="px-3 py-1 bg-white/5 rounded-full border border-white/10 text-xs text-slate-400 flex items-center gap-2">
                <span className="capitalize text-indigo-400 font-bold">{status}</span>
                <span className="w-px h-3 bg-white/10" />
                <span className="text-white font-medium truncate max-w-[200px]">{currentProject?.config.title}</span>
              </div>
            )}
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 bg-white/5 rounded-lg border border-white/10 p-1">
              <button className="p-1.5 text-slate-400 hover:text-white transition-colors hover:bg-white/5 rounded">
                <HelpCircle className="w-4 h-4" />
              </button>
              <button className="p-1.5 text-slate-400 hover:text-white transition-colors relative hover:bg-white/5 rounded">
                <Bell className="w-4 h-4" />
                <div className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-indigo-500 rounded-full border border-black" />
              </button>
            </div>
            <div className="w-8 h-8 rounded-lg bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center">
              <User className="w-4 h-4 text-indigo-400" />
            </div>
            {status === 'editing' && (
              <button className="sleek-btn-primary ml-2">
                Export & Share
              </button>
            )}
          </div>
        </header>

        {/* Dynamic Content Views */}
        <div className="flex-1 overflow-auto p-6 relative">
          <AnimatePresence mode="wait">
            {status === 'idle' && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-5xl mx-auto h-full"
              >
                <Dashboard onStartProject={handleStartProject} />
              </motion.div>
            )}

            {status === 'ideating' && (
              <motion.div
                key="config"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                className="max-w-4xl mx-auto"
              >
                <ProjectConfigForm 
                  project={currentProject!} 
                  onComplete={handleConfigComplete}
                  onCancel={() => setStatus('idle')}
                />
              </motion.div>
            )}

            {(status === 'scripting' || status === 'storyboarding' || status === 'generating') && (
              <motion.div
                key="progress"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full flex items-center justify-center"
              >
                <GenerationProgress 
                  project={currentProject!} 
                  status={status}
                  onStatusChange={setStatus}
                  onComplete={handleGenerationComplete}
                />
              </motion.div>
            )}

            {(status === 'editing' || status === 'rendering' || status === 'completed') && (
              <motion.div
                key="editor"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full -mx-8 -my-8"
              >
                <VideoEditor 
                  project={currentProject!} 
                  onExport={() => setStatus('rendering')}
                  onBack={() => setStatus('idle')}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Ambient background effect */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-500/10 blur-[100px] rounded-full translate-y-1/2 -translate-x-1/2 pointer-events-none" />
      </main>
    </div>
  );
}
