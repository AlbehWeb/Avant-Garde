import React from 'react';
import { Server, Wifi, Zap, Activity, MapPin, Box, Cpu, AlertTriangle } from 'lucide-react';

const Infrastructure: React.FC = () => {
  return (
    <div className="p-8 overflow-auto h-full animate-fade-in bg-slate-50">
      <div className="mb-8 flex justify-between items-end">
        <div>
            <h1 className="text-2xl font-bold text-slate-900">Infrastructure Digital Twin</h1>
            <p className="text-slate-500">Real-time monitoring of physical and digital assets.</p>
        </div>
        <div className="flex gap-2">
            <span className="flex items-center px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold border border-green-200">
                <Activity className="w-3 h-3 mr-1" /> All Systems Operational
            </span>
        </div>
      </div>

      {/* Asset Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        
        {/* HQ Twin Card */}
        <div className="bg-slate-900 rounded-xl p-6 text-white shadow-xl lg:col-span-2 relative overflow-hidden group">
            <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]"></div>
            <div className="relative z-10 flex justify-between items-start">
                <div>
                    <h3 className="text-lg font-bold flex items-center"><MapPin className="w-5 h-5 mr-2 text-indigo-400" /> Global HQ (Dubai)</h3>
                    <p className="text-slate-400 text-xs">Smart Building OS v2.1</p>
                </div>
                <div className="bg-white/10 px-3 py-1 rounded text-xs font-mono">ID: BLD-001-DXB</div>
            </div>
            
            <div className="mt-8 grid grid-cols-3 gap-4">
                <div className="bg-white/5 p-4 rounded-lg border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors">
                    <div className="flex justify-between mb-2">
                        <Zap className="w-5 h-5 text-yellow-400" />
                        <span className="text-xs text-slate-400">Energy</span>
                    </div>
                    <p className="text-2xl font-bold">452 <span className="text-sm font-normal text-slate-400">kWh</span></p>
                    <div className="w-full bg-slate-700 h-1 mt-2 rounded"><div className="bg-yellow-400 w-[60%] h-1 rounded"></div></div>
                </div>
                <div className="bg-white/5 p-4 rounded-lg border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors">
                    <div className="flex justify-between mb-2">
                        <Users className="w-5 h-5 text-blue-400" />
                        <span className="text-xs text-slate-400">Occupancy</span>
                    </div>
                    <p className="text-2xl font-bold">82 <span className="text-sm font-normal text-slate-400">%</span></p>
                    <div className="w-full bg-slate-700 h-1 mt-2 rounded"><div className="bg-blue-400 w-[82%] h-1 rounded"></div></div>
                </div>
                <div className="bg-white/5 p-4 rounded-lg border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors">
                    <div className="flex justify-between mb-2">
                        <Wifi className="w-5 h-5 text-green-400" />
                        <span className="text-xs text-slate-400">Network</span>
                    </div>
                    <p className="text-2xl font-bold">1.2 <span className="text-sm font-normal text-slate-400">Gbps</span></p>
                    <div className="w-full bg-slate-700 h-1 mt-2 rounded"><div className="bg-green-400 w-[95%] h-1 rounded"></div></div>
                </div>
            </div>

            {/* Simulated 3D wireframe decoration */}
            <div className="absolute -bottom-10 -right-10 w-64 h-64 border-4 border-indigo-500/20 rounded-full animate-pulse"></div>
            <div className="absolute -bottom-16 -right-16 w-80 h-80 border-2 border-indigo-500/10 rounded-full"></div>
        </div>

        {/* Server Status */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
            <h3 className="font-bold text-slate-900 mb-4 flex items-center">
                <Server className="w-5 h-5 mr-2 text-indigo-600" /> Cloud Resources
            </h3>
            <div className="space-y-4">
                <div>
                    <div className="flex justify-between text-sm mb-1">
                        <span className="text-slate-600">AWS - US East</span>
                        <span className="text-green-600 font-bold">Healthy</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2 rounded-full"><div className="bg-green-500 w-full h-2 rounded-full"></div></div>
                </div>
                <div>
                    <div className="flex justify-between text-sm mb-1">
                        <span className="text-slate-600">Azure - EU West</span>
                        <span className="text-green-600 font-bold">Healthy</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2 rounded-full"><div className="bg-green-500 w-full h-2 rounded-full"></div></div>
                </div>
                <div>
                    <div className="flex justify-between text-sm mb-1">
                        <span className="text-slate-600">Private Cloud</span>
                        <span className="text-amber-600 font-bold">Maintenance</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2 rounded-full"><div className="bg-amber-500 w-[90%] h-2 rounded-full striped-bar"></div></div>
                </div>
            </div>
            
            <div className="mt-6 pt-6 border-t border-slate-100">
                <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-500">Monthly Cost Est.</span>
                    <span className="font-bold text-slate-900">$12,450</span>
                </div>
            </div>
        </div>
      </div>

      {/* Equipment / IoT List */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50/50 flex justify-between items-center">
            <h3 className="font-bold text-slate-900">IoT Device Status</h3>
            <button className="text-xs text-indigo-600 font-bold hover:underline">Manage Devices</button>
        </div>
        <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-500">
                <tr>
                    <th className="px-6 py-3 text-left">Device Name</th>
                    <th className="px-6 py-3 text-left">Type</th>
                    <th className="px-6 py-3 text-left">Location</th>
                    <th className="px-6 py-3 text-left">Uptime</th>
                    <th className="px-6 py-3 text-left">Status</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
                <tr className="hover:bg-slate-50">
                    <td className="px-6 py-4 font-medium text-slate-900 flex items-center"><Box className="w-4 h-4 mr-2 text-slate-400" /> Sensor Hub Alpha</td>
                    <td className="px-6 py-4">Environment Monitor</td>
                    <td className="px-6 py-4">Server Room A</td>
                    <td className="px-6 py-4 text-slate-600">45d 12h</td>
                    <td className="px-6 py-4"><span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">Active</span></td>
                </tr>
                <tr className="hover:bg-slate-50">
                    <td className="px-6 py-4 font-medium text-slate-900 flex items-center"><Cpu className="w-4 h-4 mr-2 text-slate-400" /> Gateway Node 04</td>
                    <td className="px-6 py-4">Network Gateway</td>
                    <td className="px-6 py-4">Floor 2 East</td>
                    <td className="px-6 py-4 text-slate-600">12d 4h</td>
                    <td className="px-6 py-4"><span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">Active</span></td>
                </tr>
                <tr className="hover:bg-slate-50">
                    <td className="px-6 py-4 font-medium text-slate-900 flex items-center"><AlertTriangle className="w-4 h-4 mr-2 text-amber-500" /> HVAC Controller 2</td>
                    <td className="px-6 py-4">Climate Control</td>
                    <td className="px-6 py-4">Main Lobby</td>
                    <td className="px-6 py-4 text-slate-600">0d 2h</td>
                    <td className="px-6 py-4"><span className="px-2 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-bold">Warning</span></td>
                </tr>
            </tbody>
        </table>
      </div>
    </div>
  );
};

// Helper for icon
function Users({ className }: { className?: string }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
    )
}

export default Infrastructure;