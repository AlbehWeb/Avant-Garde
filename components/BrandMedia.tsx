import React from 'react';
import { Megaphone, ThumbsUp, MessageSquare, Share2, Globe, TrendingUp, ArrowUp, ArrowDown } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const socialData = [
  { platform: 'LinkedIn', sentiment: 85, volume: 4500 },
  { platform: 'Twitter', sentiment: 60, volume: 8200 },
  { platform: 'Instagram', sentiment: 90, volume: 6100 },
  { platform: 'News', sentiment: 75, volume: 1200 },
];

const campaigns = [
  { name: 'Synergy Launch', status: 'Active', reach: '2.4M', engagement: '4.8%', sentiment: 'Positive' },
  { name: 'Eco-Initiative', status: 'Active', reach: '1.1M', engagement: '6.2%', sentiment: 'Very Positive' },
  { name: 'Q3 Hiring', status: 'Ended', reach: '500k', engagement: '2.1%', sentiment: 'Neutral' },
];

const BrandMedia: React.FC = () => {
  return (
    <div className="p-8 overflow-auto h-full animate-fade-in bg-slate-50">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Brand & Media Command</h1>
        <p className="text-slate-500">Real-time reputation monitoring and campaign performance.</p>
      </div>

      {/* Hero Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-br from-pink-500 to-rose-600 rounded-xl p-6 text-white shadow-lg">
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-pink-100 text-sm font-medium">Brand Sentiment Score</p>
                    <h3 className="text-3xl font-bold mt-1">78/100</h3>
                </div>
                <ThumbsUp className="text-pink-200" />
            </div>
            <div className="mt-4 flex items-center text-sm text-pink-100">
                <ArrowUp className="w-4 h-4 mr-1" /> +2.4% vs last week
            </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-slate-500 text-sm font-medium">Total Share of Voice</p>
                    <h3 className="text-3xl font-bold mt-1 text-slate-900">12.5%</h3>
                </div>
                <Megaphone className="text-indigo-500" />
            </div>
            <p className="text-xs text-slate-400 mt-4">Industry Leader: 15%</p>
        </div>

        <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-slate-500 text-sm font-medium">Mention Volume</p>
                    <h3 className="text-3xl font-bold mt-1 text-slate-900">14.2k</h3>
                </div>
                <MessageSquare className="text-blue-500" />
            </div>
            <div className="mt-4 flex items-center text-sm text-green-600 font-medium">
                <ArrowUp className="w-4 h-4 mr-1" /> Spike detected
            </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-slate-500 text-sm font-medium">PR Impact Value</p>
                    <h3 className="text-3xl font-bold mt-1 text-slate-900">$450k</h3>
                </div>
                <Globe className="text-emerald-500" />
            </div>
            <p className="text-xs text-slate-400 mt-4">Est. Ad Value Equivalent</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Sentiment Analysis Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-900 mb-6">Sentiment by Channel</h3>
            <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={socialData} layout="vertical" margin={{ left: 20 }}>
                        <XAxis type="number" domain={[0, 100]} hide />
                        <YAxis dataKey="platform" type="category" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12, fontWeight: 'bold'}} />
                        <Tooltip cursor={{fill: 'transparent'}} />
                        <Bar dataKey="sentiment" radius={[0, 4, 4, 0]} barSize={30}>
                            {socialData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.sentiment > 80 ? '#10b981' : entry.sentiment > 60 ? '#3b82f6' : '#f59e0b'} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>

        {/* Live Feed */}
        <div className="bg-slate-900 rounded-xl p-6 text-white shadow-lg overflow-hidden relative">
            <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <h3 className="font-bold text-sm uppercase tracking-wider">Live Media Monitor</h3>
            </div>
            <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                <div className="bg-white/10 p-3 rounded-lg border border-white/5">
                    <div className="flex justify-between items-start mb-1">
                        <span className="text-xs text-blue-300 font-bold">Twitter</span>
                        <span className="text-[10px] text-slate-400">2m ago</span>
                    </div>
                    <p className="text-xs text-slate-300">"SynergyOS just changed how we handle our franchise ops. Incredible update!"</p>
                </div>
                <div className="bg-white/10 p-3 rounded-lg border border-white/5">
                    <div className="flex justify-between items-start mb-1">
                        <span className="text-xs text-blue-300 font-bold">TechCrunch</span>
                        <span className="text-[10px] text-slate-400">15m ago</span>
                    </div>
                    <p className="text-xs text-slate-300">Article: "The Rise of Executive Operating Systems in 2025"</p>
                </div>
                <div className="bg-white/10 p-3 rounded-lg border border-white/5">
                    <div className="flex justify-between items-start mb-1">
                        <span className="text-xs text-blue-300 font-bold">LinkedIn</span>
                        <span className="text-[10px] text-slate-400">1h ago</span>
                    </div>
                    <p className="text-xs text-slate-300">Competitor X announced a similar feature. Market reacting mixed.</p>
                </div>
            </div>
        </div>
      </div>

      {/* Campaigns Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50/50">
            <h3 className="font-bold text-slate-900">Active Campaigns</h3>
        </div>
        <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-500">
                <tr>
                    <th className="px-6 py-3 text-left">Campaign Name</th>
                    <th className="px-6 py-3 text-left">Status</th>
                    <th className="px-6 py-3 text-left">Reach</th>
                    <th className="px-6 py-3 text-left">Engagement</th>
                    <th className="px-6 py-3 text-left">AI Sentiment</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
                {campaigns.map((c, i) => (
                    <tr key={i} className="hover:bg-slate-50">
                        <td className="px-6 py-4 font-medium text-slate-900">{c.name}</td>
                        <td className="px-6 py-4">
                            <span className={`px-2 py-1 rounded-full text-xs font-bold ${c.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600'}`}>
                                {c.status}
                            </span>
                        </td>
                        <td className="px-6 py-4 text-slate-600">{c.reach}</td>
                        <td className="px-6 py-4 text-slate-600">{c.engagement}</td>
                        <td className="px-6 py-4">
                            <span className={`px-2 py-1 rounded text-xs font-bold border ${c.sentiment.includes('Positive') ? 'bg-green-50 text-green-700 border-green-200' : 'bg-slate-50 text-slate-700 border-slate-200'}`}>
                                {c.sentiment}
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

export default BrandMedia;