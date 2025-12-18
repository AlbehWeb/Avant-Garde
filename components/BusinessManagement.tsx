import React from 'react';
import { ShieldCheck, Vote, PieChart, TrendingUp, AlertTriangle, Users, FileText, CheckCircle } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';

const financialData = [
  { month: 'Jan', revenue: 45000, expenses: 32000 },
  { month: 'Feb', revenue: 52000, expenses: 34000 },
  { month: 'Mar', revenue: 48000, expenses: 31000 },
  { month: 'Apr', revenue: 61000, expenses: 38000 },
  { month: 'May', revenue: 55000, expenses: 36000 },
  { month: 'Jun', revenue: 67000, expenses: 39000 },
];

const proposals = [
  { id: 1, title: 'Expand to South Korea', type: 'Strategic', votesFor: 85, votesAgainst: 15, status: 'Active', deadline: '2 days' },
  { id: 2, title: 'Q3 Budget Allocation', type: 'Finance', votesFor: 92, votesAgainst: 8, status: 'Passed', deadline: 'Closed' },
  { id: 3, title: 'New Vendor Policy', type: 'Governance', votesFor: 45, votesAgainst: 55, status: 'Active', deadline: '5 hours' },
];

const BusinessManagement: React.FC = () => {
  return (
    <div className="p-8 overflow-auto h-full animate-fade-in bg-[#0f172a] text-white">
      <div className="mb-8 flex justify-between items-end">
        <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">Business Governance & Finance</h1>
            <p className="text-slate-400 mt-1">DAO-based decision making and real-time fiscal oversight.</p>
        </div>
        <div className="flex gap-3">
            <button className="px-4 py-2 bg-indigo-600/20 border border-indigo-500/50 text-indigo-300 rounded-lg text-sm font-bold hover:bg-indigo-600/40 transition-all flex items-center">
                <FileText className="w-4 h-4 mr-2" /> Financial Report
            </button>
            <button className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-sm font-bold shadow-[0_0_15px_rgba(16,185,129,0.4)] transition-all flex items-center">
                <Vote className="w-4 h-4 mr-2" /> New Proposal
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Financial Overview */}
        <div className="lg:col-span-2 glass-panel rounded-2xl p-6 relative overflow-hidden bg-white/5 border border-white/10">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold flex items-center gap-2">
                    <TrendingUp className="text-emerald-400" /> Cash Flow Forecast
                </h3>
                <span className="text-xs font-mono text-emerald-400 bg-emerald-900/30 px-2 py-1 rounded border border-emerald-500/30">
                    AI CONFIDENCE: 98%
                </span>
            </div>
            <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={financialData}>
                        <defs>
                            <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                            </linearGradient>
                            <linearGradient id="colorExp" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                                <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <XAxis dataKey="month" stroke="#64748b" />
                        <YAxis stroke="#64748b" />
                        <Tooltip 
                            contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
                            itemStyle={{ color: '#f8fafc' }}
                        />
                        <Area type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                        <Area type="monotone" dataKey="expenses" stroke="#ef4444" strokeWidth={3} fillOpacity={1} fill="url(#colorExp)" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>

        {/* Risk Assessment */}
        <div className="glass-panel rounded-2xl p-6 bg-white/5 border border-white/10">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <AlertTriangle className="text-amber-400" /> Risk Heatmap
            </h3>
            <div className="space-y-4">
                <div>
                    <div className="flex justify-between text-sm mb-1">
                        <span className="text-slate-300">Regulatory Compliance</span>
                        <span className="text-green-400 font-mono">LOW</span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div className="bg-green-500 h-full w-[15%]"></div>
                    </div>
                </div>
                <div>
                    <div className="flex justify-between text-sm mb-1">
                        <span className="text-slate-300">Market Volatility</span>
                        <span className="text-amber-400 font-mono">MED</span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div className="bg-amber-500 h-full w-[45%]"></div>
                    </div>
                </div>
                <div>
                    <div className="flex justify-between text-sm mb-1">
                        <span className="text-slate-300">Supply Chain</span>
                        <span className="text-red-400 font-mono">HIGH</span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div className="bg-red-500 h-full w-[85%] animate-pulse"></div>
                    </div>
                </div>
            </div>
            
            <div className="mt-8 p-4 bg-amber-900/20 border border-amber-500/30 rounded-xl">
                <p className="text-xs text-amber-200 leading-relaxed">
                    <strong>AI Insight:</strong> Supply chain disruption predicted in APAC region due to weather patterns. Recommend diversifying vendor list for Q3.
                </p>
            </div>
        </div>
      </div>

      {/* Active Governance Proposals */}
      <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <ShieldCheck className="text-indigo-400" /> Active Governance (DAO)
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {proposals.map(prop => (
              <div key={prop.id} className="glass-panel p-5 rounded-xl bg-white/5 border border-white/10 hover:border-indigo-500/50 transition-all group relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500"></div>
                  <div className="flex justify-between items-start mb-3">
                      <span className="text-xs font-mono text-slate-400 uppercase tracking-widest">{prop.type}</span>
                      <span className={`text-xs px-2 py-1 rounded font-bold ${prop.status === 'Active' ? 'bg-green-900/50 text-green-400 border border-green-700' : 'bg-slate-700 text-slate-300'}`}>
                          {prop.status}
                      </span>
                  </div>
                  <h4 className="text-lg font-bold text-white mb-4 group-hover:text-indigo-300 transition-colors">{prop.title}</h4>
                  
                  <div className="mb-4">
                      <div className="flex justify-between text-xs text-slate-400 mb-1">
                          <span>Approval</span>
                          <span>{prop.votesFor}%</span>
                      </div>
                      <div className="w-full bg-slate-800 h-1.5 rounded-full flex overflow-hidden">
                          <div className="bg-indigo-500 h-full" style={{ width: `${prop.votesFor}%` }}></div>
                          <div className="bg-slate-600 h-full" style={{ width: `${prop.votesAgainst}%` }}></div>
                      </div>
                  </div>
                  
                  <div className="flex justify-between items-center pt-4 border-t border-white/5">
                      <div className="flex -space-x-2">
                          {[1,2,3].map(i => (
                              <div key={i} className="w-6 h-6 rounded-full bg-slate-700 border border-slate-900"></div>
                          ))}
                      </div>
                      <button className="text-xs font-bold text-indigo-400 hover:text-white transition-colors">
                          CAST VOTE &rarr;
                      </button>
                  </div>
              </div>
          ))}
      </div>
    </div>
  );
};

export default BusinessManagement;