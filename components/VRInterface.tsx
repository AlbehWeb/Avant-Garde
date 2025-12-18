import React from 'react';
import { Activity, Globe, MessageSquare, Zap } from 'lucide-react';

const VRInterface: React.FC = () => {
  return (
    <div className="h-full w-full flex items-center justify-center p-10 overflow-hidden relative perspective-2000">
        
        {/* Curved Container simulation via CSS transforms */}
        <div className="flex gap-8 transform-style-3d items-center justify-center">
            
            {/* Left Wing - Comms */}
            <div className="w-[400px] h-[600px] bg-black/60 backdrop-blur-xl border border-white/10 rounded-3xl p-6 transform -rotate-y-12 translate-z-[-100px] hover:translate-z-0 transition-all duration-500 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
                    <MessageSquare className="text-blue-400" />
                    <h2 className="text-xl font-bold text-white">Live Comms</h2>
                </div>
                <div className="space-y-4">
                    <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                        <div className="flex justify-between mb-2"><span className="font-bold text-slate-200">Sarah Chen</span> <span className="text-xs text-slate-400">Now</span></div>
                        <p className="text-sm text-slate-300">Just updated the Q3 projections in the DAO module.</p>
                    </div>
                    <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                        <div className="flex justify-between mb-2"><span className="font-bold text-slate-200">System</span> <span className="text-xs text-slate-400">2m</span></div>
                        <p className="text-sm text-slate-300">Alert: Supply chain latency detected in EMEA region.</p>
                    </div>
                </div>
            </div>

            {/* Center - Main Command */}
            <div className="w-[600px] h-[700px] bg-black/70 backdrop-blur-2xl border border-indigo-500/30 rounded-[40px] p-8 transform translate-z-[50px] shadow-[0_0_100px_rgba(79,70,229,0.3)] z-10 flex flex-col">
                <div className="flex justify-center mb-8">
                    <div className="h-16 w-16 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/50">
                        <Globe className="w-8 h-8 text-white animate-pulse-slow" />
                    </div>
                </div>
                <h1 className="text-3xl font-bold text-center text-white mb-2">SynergyOS Spatial</h1>
                <p className="text-center text-indigo-300 mb-10 font-mono text-sm">READY FOR INPUT</p>

                <div className="grid grid-cols-2 gap-4 flex-1">
                    <button className="bg-white/5 hover:bg-indigo-600/80 border border-white/10 rounded-2xl flex flex-col items-center justify-center p-6 transition-all group">
                        <Zap className="w-10 h-10 text-yellow-400 group-hover:text-white mb-4" />
                        <span className="font-bold text-lg">Quick Action</span>
                    </button>
                    <button className="bg-white/5 hover:bg-emerald-600/80 border border-white/10 rounded-2xl flex flex-col items-center justify-center p-6 transition-all group">
                        <Activity className="w-10 h-10 text-emerald-400 group-hover:text-white mb-4" />
                        <span className="font-bold text-lg">Health Check</span>
                    </button>
                </div>
                
                <div className="mt-8 text-center">
                    <button className="px-8 py-4 bg-white text-black rounded-full font-bold text-lg shadow-xl hover:scale-105 transition-transform">
                        Launch Full Immersion
                    </button>
                </div>
            </div>

            {/* Right Wing - Data */}
            <div className="w-[400px] h-[600px] bg-black/60 backdrop-blur-xl border border-white/10 rounded-3xl p-6 transform rotate-y-12 translate-z-[-100px] hover:translate-z-0 transition-all duration-500 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
                    <Activity className="text-pink-400" />
                    <h2 className="text-xl font-bold text-white">Vitals</h2>
                </div>
                <div className="space-y-6">
                    <div>
                        <div className="flex justify-between mb-2 text-sm text-slate-300"><span>Revenue Goal</span> <span>85%</span></div>
                        <div className="w-full bg-slate-800 h-3 rounded-full overflow-hidden"><div className="bg-gradient-to-r from-indigo-500 to-pink-500 w-[85%] h-full"></div></div>
                    </div>
                    <div>
                        <div className="flex justify-between mb-2 text-sm text-slate-300"><span>System Load</span> <span>32%</span></div>
                        <div className="w-full bg-slate-800 h-3 rounded-full overflow-hidden"><div className="bg-emerald-500 w-[32%] h-full"></div></div>
                    </div>
                    
                    <div className="mt-8 p-4 border border-dashed border-white/20 rounded-xl text-center">
                        <p className="text-2xl font-bold text-white">$12.4M</p>
                        <p className="text-xs text-slate-400 uppercase tracking-widest mt-1">Daily Volume</p>
                    </div>
                </div>
            </div>

        </div>
    </div>
  );
};

export default VRInterface;