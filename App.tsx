import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import DailyBrief from './components/DailyBrief';
import CRM from './components/CRM';
import Projects from './components/Projects';
import Administration from './components/Administration';
import GalacticHub from './components/GalacticHub';
import HumanResources from './components/HumanResources';
import Strategy from './components/Strategy';
import BrandMedia from './components/BrandMedia';
import Infrastructure from './components/Infrastructure';
import WorkflowDesigner from './components/WorkflowDesigner';
import IntroExperience from './components/IntroExperience';
import BusinessManagement from './components/BusinessManagement';
import Expansion from './components/Expansion';
import DigitalPlatforms from './components/DigitalPlatforms';
import VRInterface from './components/VRInterface';
import SynergyHub from './components/SynergyHub';
import { Tab, UserProfile } from './types';
import { Bell, Glasses, Monitor } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.DASHBOARD);
  const [spatialMode, setSpatialMode] = useState(false);
  
  // Auth & Intro State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [dailyMood, setDailyMood] = useState<number | null>(null);
  const [userPhoto, setUserPhoto] = useState<string | null>(null);

  const handleIntroComplete = (user: UserProfile, mood: number, photo: string | null) => {
    setCurrentUser(user);
    setDailyMood(mood);
    setUserPhoto(photo);
    setIsAuthenticated(true);
  };

  const renderContent = () => {
    switch (activeTab) {
      case Tab.GALACTIC_HUB: return <GalacticHub />;
      case Tab.DASHBOARD: return <Dashboard />;
      case Tab.BRIEF: return <DailyBrief onNavigate={setActiveTab} />;
      case Tab.CRM: return <CRM />;
      case Tab.PROJECTS: return <Projects />;
      case Tab.ADMIN: return <Administration />;
      case Tab.HR: return <HumanResources currentUserMood={dailyMood} currentUser={currentUser} currentUserPhoto={userPhoto} />;
      case Tab.STRATEGY: return <Strategy />;
      case Tab.BRAND_MEDIA: return <BrandMedia />;
      case Tab.INFRASTRUCTURE: return <Infrastructure />;
      case Tab.WORKFLOW: return <WorkflowDesigner />;
      case Tab.BUSINESS_MGMT: return <BusinessManagement />;
      case Tab.EXPANSION: return <Expansion />;
      case Tab.DIGITAL_PLATFORMS: return <DigitalPlatforms />;
      case Tab.VR_INTERFACE: return <VRInterface />;
      case Tab.SYNERGY_HUB: return <SynergyHub />;
      default:
        return (
            <div className="flex flex-col items-center justify-center h-full text-slate-500">
                <div className="p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl text-center">
                    <p className="text-xl font-medium text-white mb-2">Module Under Construction</p>
                    <p className="text-sm font-mono text-slate-400">The {activeTab} system is initializing...</p>
                </div>
            </div>
        );
    }
  };

  const getPageTitle = () => {
    // Map existing enum to string title
    return activeTab.replace(/_/g, ' ').toUpperCase();
  };

  if (!isAuthenticated) {
    return <IntroExperience onComplete={handleIntroComplete} />;
  }

  const isDarkBg = true; // Always dark mode for sci-fi look

  return (
    <div className={`h-screen w-full bg-[#020617] font-sans overflow-hidden text-white transition-all duration-700 ${spatialMode ? 'spatial-scene p-10 bg-[url("https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop")] bg-cover bg-center' : ''}`}>
      
      {/* SPATIAL CONTAINER */}
      <div className={`flex h-full w-full transition-transform duration-700 ease-out ${spatialMode ? 'scale-95 rotate-y-1' : ''}`} 
           style={spatialMode ? { transform: 'rotateX(5deg) scale(0.9)' } : {}}>
        
        <Sidebar activeTab={activeTab} onTabChange={setActiveTab} isSpatial={spatialMode} />

        <main className={`flex-1 flex flex-col min-w-0 relative transition-all duration-500 ${spatialMode ? 'ml-8 rounded-3xl overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.8)] border border-white/10 bg-[#0f172a]/80 backdrop-blur-2xl' : 'bg-[#0f172a]'}`}>
          
          {/* Header */}
          {activeTab !== Tab.GALACTIC_HUB && activeTab !== Tab.VR_INTERFACE && (
              <header className="h-20 border-b border-white/5 flex items-center justify-between px-8 flex-shrink-0 bg-white/5 backdrop-blur-sm z-10">
                <div>
                    <h2 className="text-xl font-bold text-white tracking-tight">{getPageTitle()}</h2>
                    <p className="text-xs text-indigo-400 font-mono mt-1">SECURE // ENCRYPTED // LIVE</p>
                </div>
                
                <div className="flex items-center space-x-6">
                    {/* Spatial Toggle */}
                    <button 
                        onClick={() => setSpatialMode(!spatialMode)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-all ${spatialMode ? 'bg-indigo-500 border-indigo-400 text-white shadow-[0_0_15px_rgba(99,102,241,0.6)]' : 'bg-transparent border-white/20 text-slate-400 hover:text-white'}`}
                    >
                        {spatialMode ? <Monitor size={16} /> : <Glasses size={16} />}
                        <span className="text-xs font-bold tracking-wider">{spatialMode ? '2D VIEW' : 'SPATIAL VIEW'}</span>
                    </button>

                    <button className="p-2 text-slate-400 hover:text-indigo-400 relative transition-colors">
                        <Bell className="w-6 h-6" />
                        <span className="absolute top-2 right-2 h-2.5 w-2.5 bg-red-500 rounded-full border-2 border-[#0f172a] animate-pulse"></span>
                    </button>
                    
                    <div className="flex items-center gap-3 pl-6 border-l border-white/10">
                        <div className="text-right hidden md:block">
                            <p className="text-sm font-bold text-white">{currentUser?.full_name}</p>
                            <p className="text-[10px] text-emerald-400 font-mono">ONLINE</p>
                        </div>
                        <div className="h-10 w-10 rounded-full overflow-hidden border border-white/20">
                             <img 
                                src={userPhoto || "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex"} 
                                alt="Profile" 
                                className={`w-full h-full object-cover ${userPhoto ? 'transform scale-x-[-1]' : ''}`}
                              />
                        </div>
                    </div>
                </div>
              </header>
          )}

          <div className="flex-1 overflow-hidden relative">
            {renderContent()}
          </div>
        </main>
      </div>
      
      {/* Spatial Ambience (Only visible in Spatial Mode) */}
      {spatialMode && (
          <div className="fixed inset-0 pointer-events-none z-0 bg-gradient-to-t from-indigo-900/20 via-transparent to-transparent mix-blend-overlay"></div>
      )}
    </div>
  );
};

export default App;