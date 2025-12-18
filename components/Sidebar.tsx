import React from 'react';
import { 
  LayoutDashboard, FileText, Users, Briefcase, Settings, Activity,
  Globe, Target, BarChart2, Trophy, UserCheck, Building2, Megaphone,
  Server, Cpu, Map, Glasses, Zap, BookOpen, FileCode, Workflow, Hexagon
} from 'lucide-react';
import { Tab } from '../types';

interface SidebarProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
  isSpatial?: boolean;
}

const NavGroup = ({ title, children }: { title: string, children?: React.ReactNode }) => (
  <div className="mb-6">
    <h3 className="px-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 font-mono">{title}</h3>
    {children}
  </div>
);

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange, isSpatial }) => {
  const getButtonClass = (tab: Tab) => {
    const active = activeTab === tab;
    return `w-full flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 mb-1 group relative overflow-hidden
      ${active 
        ? 'bg-gradient-to-r from-indigo-600/90 to-purple-600/90 text-white shadow-[0_0_20px_rgba(99,102,241,0.5)] border border-white/10' 
        : 'text-slate-400 hover:bg-white/5 hover:text-white border border-transparent'}`;
  };

  const NavItem = ({ tab, icon: Icon, label }: { tab: Tab, icon: any, label: string }) => (
    <button onClick={() => onTabChange(tab)} className={getButtonClass(tab)}>
      <Icon className={`w-4 h-4 mr-3 ${activeTab === tab ? 'text-white' : 'text-slate-500 group-hover:text-indigo-400 transition-colors'}`} /> 
      <span className="relative z-10">{label}</span>
      {activeTab === tab && <div className="absolute inset-0 bg-white/10 animate-pulse-slow"></div>}
    </button>
  );

  return (
    <aside className={`w-72 bg-[#020617]/90 backdrop-blur-xl border-r border-white/5 flex flex-col z-20 h-full flex-shrink-0 transition-all duration-500 ${isSpatial ? 'translate-z-12 shadow-2xl' : ''}`}>
      {/* Brand */}
      <div className="h-20 flex items-center px-6 border-b border-white/5 bg-gradient-to-b from-white/5 to-transparent">
        <div className="h-10 w-10 bg-indigo-600 rounded-xl flex items-center justify-center mr-3 shadow-[0_0_15px_rgba(79,70,229,0.5)] border border-white/10">
            <Hexagon className="w-6 h-6 text-white" />
        </div>
        <div>
            <span className="text-xl font-bold tracking-tight text-white block leading-none">Synergy<span className="text-indigo-400">OS</span></span>
            <span className="text-[10px] text-slate-500 font-mono tracking-widest">SENTIENT V2.0</span>
        </div>
      </div>

      <nav className="flex-1 px-4 py-6 overflow-y-auto space-y-1 custom-scrollbar">
        <NavGroup title="Core Command">
            <NavItem tab={Tab.DASHBOARD} icon={LayoutDashboard} label="Command Center" />
            <NavItem tab={Tab.GALACTIC_HUB} icon={Globe} label="Galactic Hub 3D" />
            <NavItem tab={Tab.SYNERGY_HUB} icon={Zap} label="Synergy AI Core" />
        </NavGroup>

        <NavGroup title="Strategic Operations">
            <NavItem tab={Tab.BRIEF} icon={FileText} label="Daily Brief" />
            <NavItem tab={Tab.STRATEGY} icon={Target} label="Strategy & Risk" />
            <NavItem tab={Tab.BUSINESS_MGMT} icon={Building2} label="Governance DAO" />
            <NavItem tab={Tab.EXPANSION} icon={Map} label="Global Expansion" />
        </NavGroup>

        <NavGroup title="Execution Layer">
            <NavItem tab={Tab.PROJECTS} icon={Briefcase} label="Projects & Agile" />
            <NavItem tab={Tab.CRM} icon={Users} label="CRM Intelligence" />
            <NavItem tab={Tab.HR} icon={UserCheck} label="Talent & Culture" />
            <NavItem tab={Tab.WORKFLOW} icon={Workflow} label="Workflow Design" />
        </NavGroup>

        <NavGroup title="Digital Infrastructure">
            <NavItem tab={Tab.INFRASTRUCTURE} icon={Server} label="Digital Twins" />
            <NavItem tab={Tab.DIGITAL_PLATFORMS} icon={Cpu} label="Web3 & Blockchain" />
            <NavItem tab={Tab.BRAND_MEDIA} icon={Megaphone} label="Brand Sentiment" />
            <NavItem tab={Tab.VR_INTERFACE} icon={Glasses} label="Spatial View" />
        </NavGroup>

        <NavGroup title="System">
            <NavItem tab={Tab.ADMIN} icon={Settings} label="Administration" />
        </NavGroup>
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-white/5 bg-black/20">
        <div className="flex items-center p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all cursor-pointer group">
          <div className="relative">
            <img 
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" 
                alt="Profile" 
                className="h-10 w-10 rounded-full bg-slate-800 border-2 border-indigo-500/50"
            />
            <span className="absolute bottom-0 right-0 h-3 w-3 bg-emerald-500 border-2 border-black rounded-full shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span>
          </div>
          <div className="ml-3 overflow-hidden">
            <p className="text-sm font-bold text-white truncate group-hover:text-indigo-300 transition-colors">Alex Executive</p>
            <p className="text-[10px] text-slate-400 truncate font-mono">CEO // ACCESS LEVEL 5</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;