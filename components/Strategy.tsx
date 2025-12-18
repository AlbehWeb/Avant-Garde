import React from 'react';
import { Target, TrendingUp, AlertTriangle, CheckCircle, ArrowRight, Layers } from 'lucide-react';
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';

const data = [
  { name: 'Q1', target: 80, actual: 85 },
  { name: 'Q2', target: 85, actual: 82 },
  { name: 'Q3', target: 90, actual: 94 },
  { name: 'Q4', target: 95, actual: 91 },
];

const pillars = [
  { name: 'Global Expansion', progress: 75, status: 'On Track', color: 'bg-emerald-500' },
  { name: 'Digital Transformation', progress: 90, status: 'Ahead', color: 'bg-blue-500' },
  { name: 'Talent Acquisition', progress: 45, status: 'At Risk', color: 'bg-amber-500' },
  { name: 'Sustainability', progress: 60, status: 'On Track', color: 'bg-emerald-500' },
];

const risks = [
  { id: 1, title: 'Supply Chain Volatility', level: 'High', prob: '65%', impact: 'Critical' },
  { id: 2, title: 'Regulatory Changes (EU)', level: 'Medium', prob: '40%', impact: 'High' },
  { id: 3, title: 'Cybersecurity Threats', level: 'Medium', prob: '30%', impact: 'Severe' },
];

const Strategy: React.FC = () => {
  return (
    <div className="p-8 overflow-auto h-full animate-fade-in bg-slate-50">
      
      {/* Header Summary */}
      <div className="flex flex-col md:flex-row gap-6 mb-8">
        <div className="flex-1 bg-indigo-900 rounded-xl p-6 text-white shadow-lg relative overflow-hidden">
            <div className="absolute right-0 top-0 opacity-10"><Target className="w-32 h-32" /></div>
            <h3 className="text-indigo-200 text-sm font-bold uppercase tracking-wider mb-1">North Star Metric</h3>
            <h2 className="text-3xl font-bold mb-4">Annual Recurring Revenue (ARR)</h2>
            <div className="flex items-end gap-4">
                <div>
                    <span className="text-4xl font-bold">$12.5M</span>
                    <span className="text-emerald-400 text-sm ml-2 font-bold">+15% vs Target</span>
                </div>
            </div>
            <div className="mt-4 w-full bg-indigo-800 rounded-full h-2">
                <div className="bg-emerald-400 h-2 rounded-full w-[85%]"></div>
            </div>
            <p className="text-xs text-indigo-300 mt-2">85% towards Year-End Goal</p>
        </div>

        <div className="md:w-1/3 bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <h3 className="font-bold text-slate-900 mb-4 flex items-center"><AlertTriangle className="w-5 h-5 text-amber-500 mr-2" /> Strategic Risk Radar</h3>
            <div className="space-y-4">
                {risks.map(risk => (
                    <div key={risk.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100">
                        <div>
                            <p className="text-sm font-bold text-slate-800">{risk.title}</p>
                            <p className="text-xs text-slate-500">Prob: {risk.prob}</p>
                        </div>
                        <span className={`text-xs font-bold px-2 py-1 rounded ${risk.level === 'High' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'}`}>
                            {risk.level}
                        </span>
                    </div>
                ))}
            </div>
        </div>
      </div>

      {/* Strategic Pillars */}
      <div className="mb-8">
        <h3 className="text-xl font-bold text-slate-900 mb-6">Execution Pillars (Avant Garde 360)</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((pillar, idx) => (
                <div key={idx} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-4">
                        <div className={`p-2 rounded-lg bg-opacity-10 ${pillar.color.replace('bg-', 'text-').replace('500', '600')} ${pillar.color.replace('bg-', 'bg-').replace('500', '100')}`}>
                            <Layers className="w-5 h-5" />
                        </div>
                        <span className={`text-xs font-bold px-2 py-1 rounded ${pillar.status === 'At Risk' ? 'bg-red-50 text-red-600' : 'bg-slate-100 text-slate-600'}`}>
                            {pillar.status}
                        </span>
                    </div>
                    <h4 className="font-bold text-slate-800 mb-2">{pillar.name}</h4>
                    <div className="w-full bg-slate-100 h-2 rounded-full mb-2">
                        <div className={`h-2 rounded-full ${pillar.color}`} style={{ width: `${pillar.progress}%` }}></div>
                    </div>
                    <p className="text-xs text-slate-500 text-right">{pillar.progress}% Completed</p>
                </div>
            ))}
        </div>
      </div>

      {/* Performance Chart */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-slate-900">Quarterly Objectives Performance</h3>
            <select className="text-sm border border-slate-200 rounded-lg px-3 py-1 bg-slate-50 outline-none">
                <option>FY 2024</option>
                <option>FY 2023</option>
            </select>
        </div>
        <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                    <defs>
                        <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                            <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                        </linearGradient>
                    </defs>
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
                    <Area type="monotone" dataKey="actual" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorActual)" name="Actual" />
                    <Area type="monotone" dataKey="target" stroke="#cbd5e1" strokeWidth={2} strokeDasharray="5 5" fill="transparent" name="Target" />
                </AreaChart>
            </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
};

export default Strategy;