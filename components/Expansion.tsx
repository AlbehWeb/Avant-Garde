import React from 'react';
import { Map, TrendingUp, Building, Users, AlertCircle, CheckCircle } from 'lucide-react';

const regions = [
    { name: "North America", status: "Operational", units: 12, growth: "+15%", color: "text-emerald-400", border: "border-emerald-500" },
    { name: "EMEA", status: "Scaling", units: 8, growth: "+40%", color: "text-blue-400", border: "border-blue-500" },
    { name: "APAC", status: "Planning", units: 2, growth: "N/A", color: "text-amber-400", border: "border-amber-500" },
    { name: "LATAM", status: "Active", units: 5, growth: "+22%", color: "text-purple-400", border: "border-purple-500" },
];

const franchises = [
    { id: 'FR-001', location: 'Dubai, UAE', owner: 'Albeh Group', revenue: '$1.2M', compliance: 98, status: 'Excellent' },
    { id: 'FR-004', location: 'Mexico City, MX', owner: 'CRIAL', revenue: '$850k', compliance: 95, status: 'Good' },
    { id: 'FR-009', location: 'New York, USA', owner: 'TechGlobal', revenue: '$2.1M', compliance: 92, status: 'Excellent' },
    { id: 'FR-012', location: 'London, UK', owner: 'Pending', revenue: '-', compliance: 0, status: 'Onboarding' },
];

const Expansion: React.FC = () => {
  return (
    <div className="p-8 overflow-auto h-full animate-fade-in bg-[#0f172a] text-white">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white tracking-tight">Global Expansion</h1>
        <p className="text-slate-400 mt-1">Franchise network monitoring and strategic territory planning.</p>
      </div>

      {/* Holographic Map Placeholder */}
      <div className="w-full h-[400px] bg-slate-900/50 rounded-2xl border border-indigo-500/30 relative overflow-hidden mb-8 group">
          <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[80%] h-[80%] bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg')] bg-contain bg-no-repeat bg-center opacity-20 filter drop-shadow-[0_0_10px_rgba(99,102,241,0.5)]"></div>
          </div>
          
          {/* Animated Nodes */}
          <div className="absolute top-[30%] left-[25%] w-4 h-4 bg-emerald-500 rounded-full animate-ping"></div>
          <div className="absolute top-[30%] left-[25%] w-3 h-3 bg-emerald-400 rounded-full shadow-[0_0_20px_rgba(16,185,129,1)]"></div>
          
          <div className="absolute top-[40%] left-[55%] w-4 h-4 bg-indigo-500 rounded-full animate-ping animation-delay-2000"></div>
          <div className="absolute top-[40%] left-[55%] w-3 h-3 bg-indigo-400 rounded-full shadow-[0_0_20px_rgba(99,102,241,1)]"></div>

          <div className="absolute top-[60%] left-[80%] w-3 h-3 bg-amber-500 rounded-full animate-pulse"></div>

          <div className="absolute bottom-6 left-6 p-4 bg-black/60 backdrop-blur-md rounded-xl border border-white/10">
              <h4 className="text-xs font-bold text-indigo-300 uppercase tracking-widest mb-2">Network Status</h4>
              <div className="flex gap-4 text-sm">
                  <span className="flex items-center text-emerald-400"><CheckCircle size={14} className="mr-1"/> 24 Active Nodes</span>
                  <span className="flex items-center text-amber-400"><AlertCircle size={14} className="mr-1"/> 3 Warnings</span>
              </div>
          </div>
          
          {/* Scanline Effect */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-500/5 to-transparent h-4 w-full animate-scan pointer-events-none"></div>
      </div>

      {/* Regional Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {regions.map(r => (
              <div key={r.name} className={`p-4 rounded-xl bg-white/5 border ${r.border} border-opacity-30 hover:bg-white/10 transition-all`}>
                  <h3 className="font-bold text-white mb-1">{r.name}</h3>
                  <p className={`text-xs ${r.color} font-mono mb-4 uppercase tracking-wider`}>{r.status}</p>
                  <div className="flex justify-between items-end">
                      <div>
                          <p className="text-[10px] text-slate-400 uppercase">Units</p>
                          <p className="text-xl font-bold">{r.units}</p>
                      </div>
                      <div className="text-right">
                          <p className="text-[10px] text-slate-400 uppercase">Growth</p>
                          <p className="text-xl font-bold">{r.growth}</p>
                      </div>
                  </div>
              </div>
          ))}
      </div>

      {/* Franchise Table */}
      <div className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden">
          <div className="px-6 py-4 border-b border-white/10 flex justify-between items-center">
              <h3 className="font-bold text-white flex items-center"><Building className="w-4 h-4 mr-2 text-indigo-400" /> Franchise Units</h3>
              <button className="text-xs font-bold text-indigo-400 hover:text-white transition-colors">VIEW ALL</button>
          </div>
          <table className="w-full text-sm text-left text-slate-300">
              <thead className="bg-white/5 text-slate-400 font-mono text-xs uppercase">
                  <tr>
                      <th className="px-6 py-3">ID</th>
                      <th className="px-6 py-3">Location</th>
                      <th className="px-6 py-3">Owner</th>
                      <th className="px-6 py-3">Revenue (YTD)</th>
                      <th className="px-6 py-3">Compliance</th>
                      <th className="px-6 py-3">Status</th>
                  </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                  {franchises.map(f => (
                      <tr key={f.id} className="hover:bg-white/5 transition-colors">
                          <td className="px-6 py-4 font-mono text-indigo-300">{f.id}</td>
                          <td className="px-6 py-4">{f.location}</td>
                          <td className="px-6 py-4">{f.owner}</td>
                          <td className="px-6 py-4 font-bold text-white">{f.revenue}</td>
                          <td className="px-6 py-4">
                              <div className="w-24 bg-slate-700 h-1.5 rounded-full overflow-hidden">
                                  <div className={`h-full ${f.compliance > 90 ? 'bg-emerald-500' : 'bg-amber-500'}`} style={{ width: `${f.compliance}%` }}></div>
                              </div>
                          </td>
                          <td className="px-6 py-4">
                              <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${f.status === 'Excellent' ? 'bg-emerald-500/20 text-emerald-400' : f.status === 'Onboarding' ? 'bg-blue-500/20 text-blue-400' : 'bg-amber-500/20 text-amber-400'}`}>
                                  {f.status}
                              </span>
                          </td>
                      </tr>
                  ))}
              </tbody>
          </table>
      </div>
    </div>
  );
};

export default Expansion;