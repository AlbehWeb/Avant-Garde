import React from 'react';
import { 
  TrendingUp, 
  Users, 
  Globe, 
  ArrowUpRight,
  Zap,
  Target,
  Megaphone,
  Server,
  Building2,
  Cpu,
  Map,
  ShieldCheck,
  Briefcase,
  Clock,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';

// --- MOCK DATA ---
const financialData = [
  { name: 'Jan', revenue: 4000, profit: 2400 },
  { name: 'Feb', revenue: 3000, profit: 1398 },
  { name: 'Mar', revenue: 2000, profit: 9800 },
  { name: 'Apr', revenue: 2780, profit: 3908 },
  { name: 'May', revenue: 1890, profit: 4800 },
  { name: 'Jun', revenue: 2390, profit: 3800 },
  { name: 'Jul', revenue: 3490, profit: 4300 },
  { name: 'Aug', revenue: 4200, profit: 5100 },
  { name: 'Sep', revenue: 5100, profit: 5800 },
];

// Updated health data mapping to the 6 pillars from the whitepaper
const healthData = [
  { subject: 'HR & Talent', A: 120, fullMark: 150 },
  { subject: 'Brand & Media', A: 98, fullMark: 150 },
  { subject: 'Infrastructure', A: 86, fullMark: 150 },
  { subject: 'Web3 / Digital', A: 99, fullMark: 150 },
  { subject: 'Governance', A: 85, fullMark: 150 },
  { subject: 'Expansion', A: 65, fullMark: 150 },
];

const projectMetrics = [
  { name: "TechGlobal Rebranding", status: "In Progress", progress: 65, budget: 45000, spent: 29250, priority: "High", deadline: "Mar 31" },
  { name: "Internal HR Portal", status: "On Hold", progress: 30, budget: 15000, spent: 4000, priority: "Medium", deadline: "May 01" },
  { name: "Alpha Product Launch", status: "Planning", progress: 15, budget: 80000, spent: 5000, priority: "High", deadline: "Aug 01" },
  { name: "Annual Audit Prep", status: "Completed", progress: 100, budget: 5000, spent: 4800, priority: "High", deadline: "Jan 31" }
];

const Dashboard: React.FC = () => {
  // Project Calculations
  const totalBudget = projectMetrics.reduce((acc, p) => acc + p.budget, 0);
  const totalSpent = projectMetrics.reduce((acc, p) => acc + p.spent, 0);
  const budgetUsage = Math.round((totalSpent / totalBudget) * 100);
  const activeCount = projectMetrics.filter(p => p.status === 'In Progress' || p.status === 'Planning').length;

  return (
    <div className="p-6 lg:p-8 overflow-auto h-full animate-fade-in bg-slate-50">
      
      {/* C-SUITE HEADER */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Avant Garde 360° Overview</h1>
        <p className="text-slate-500 text-sm mt-1">Real-time awareness and predictive insights across the 6 strategic pillars.</p>
      </div>

      {/* PILLAR METRICS GRID (6 Pillars) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
        
        {/* Pillar 1: HR */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden">
            <div className="flex justify-between items-start mb-2">
                <div className="p-2 bg-blue-50 rounded-lg text-blue-600"><Users className="w-5 h-5" /></div>
                <span className="text-xs font-bold text-green-600 bg-green-50 px-1.5 py-0.5 rounded flex items-center">
                    <ArrowUpRight className="w-3 h-3 mr-1" /> 94%
                </span>
            </div>
            <h3 className="text-2xl font-bold text-slate-900">85%</h3>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-1">Team Wellbeing</p>
        </div>

        {/* Pillar 2: Brand */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden">
            <div className="flex justify-between items-start mb-2">
                <div className="p-2 bg-pink-50 rounded-lg text-pink-600"><Megaphone className="w-5 h-5" /></div>
                <span className="text-xs font-bold text-green-600 bg-green-50 px-1.5 py-0.5 rounded flex items-center">
                    <ArrowUpRight className="w-3 h-3 mr-1" /> +12%
                </span>
            </div>
            <h3 className="text-2xl font-bold text-slate-900">4.8/5</h3>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-1">Brand Sentiment</p>
        </div>

        {/* Pillar 3: Infrastructure */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden">
            <div className="flex justify-between items-start mb-2">
                <div className="p-2 bg-orange-50 rounded-lg text-orange-600"><Server className="w-5 h-5" /></div>
                <span className="text-xs font-bold text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">Stable</span>
            </div>
            <h3 className="text-2xl font-bold text-slate-900">99.9%</h3>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-1">Uptime</p>
        </div>

        {/* Pillar 4: Web3/Digital */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden">
            <div className="flex justify-between items-start mb-2">
                <div className="p-2 bg-purple-50 rounded-lg text-purple-600"><Cpu className="w-5 h-5" /></div>
                <span className="text-xs font-bold text-green-600 bg-green-50 px-1.5 py-0.5 rounded flex items-center">
                     Active
                </span>
            </div>
            <h3 className="text-2xl font-bold text-slate-900">3</h3>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-1">Smart Contracts</p>
        </div>

         {/* Pillar 5: Governance */}
         <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden">
            <div className="flex justify-between items-start mb-2">
                <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600"><ShieldCheck className="w-5 h-5" /></div>
                <span className="text-xs font-bold text-green-600 bg-green-50 px-1.5 py-0.5 rounded flex items-center">
                    Passed
                </span>
            </div>
            <h3 className="text-2xl font-bold text-slate-900">100%</h3>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-1">Compliance</p>
        </div>

         {/* Pillar 6: Expansion */}
         <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden">
            <div className="flex justify-between items-start mb-2">
                <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600"><Map className="w-5 h-5" /></div>
                <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded flex items-center">
                    New
                </span>
            </div>
            <h3 className="text-2xl font-bold text-slate-900">2</h3>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-1">Pending Franchises</p>
        </div>
      </div>

      {/* MAIN CONTENT SPLIT */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
        
        {/* LEFT COLUMN (2/3) - FINANCIALS & PROJECTS */}
        <div className="xl:col-span-2 space-y-6">
            
            {/* Financial Chart */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h3 className="text-lg font-bold text-slate-900 flex items-center">
                            <TrendingUp className="w-5 h-5 mr-2 text-indigo-600" />
                            Financial Performance
                        </h3>
                    </div>
                </div>
                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={financialData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                            <defs>
                                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3}/>
                                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                                </linearGradient>
                                <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                            <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <Tooltip 
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                            />
                            <Area type="monotone" dataKey="revenue" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                            <Area type="monotone" dataKey="profit" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorProfit)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Strategic Projects Portfolio */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-bold text-slate-900 flex items-center">
                        <Briefcase className="w-5 h-5 mr-2 text-blue-600" />
                        Strategic Projects Portfolio
                    </h3>
                    <div className="flex gap-3 text-xs">
                         <div className="flex items-center"><span className="w-2 h-2 rounded-full bg-indigo-500 mr-2"></span> Active: <span className="font-bold ml-1">{activeCount}</span></div>
                         <div className="flex items-center"><span className="w-2 h-2 rounded-full bg-emerald-500 mr-2"></span> Budget Used: <span className="font-bold ml-1">{budgetUsage}%</span></div>
                    </div>
                </div>
                
                <div className="space-y-4">
                    {projectMetrics.map((project, idx) => (
                        <div key={idx} className="flex items-center p-3 hover:bg-slate-50 rounded-lg border border-transparent hover:border-slate-100 transition-colors">
                            <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center mr-4 text-slate-500">
                                {project.status === 'Completed' ? <CheckCircle className="w-5 h-5 text-green-500" /> : 
                                 project.status === 'On Hold' ? <AlertTriangle className="w-5 h-5 text-amber-500" /> :
                                 <Briefcase className="w-5 h-5" />}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between mb-1">
                                    <h4 className="font-bold text-slate-800 text-sm truncate">{project.name}</h4>
                                    <span className="text-xs text-slate-500 font-medium">{project.progress}%</span>
                                </div>
                                <div className="w-full bg-slate-100 h-1.5 rounded-full mb-1">
                                    <div 
                                        className={`h-1.5 rounded-full ${project.status === 'Completed' ? 'bg-green-500' : project.status === 'On Hold' ? 'bg-amber-400' : 'bg-indigo-500'}`} 
                                        style={{ width: `${project.progress}%` }}
                                    ></div>
                                </div>
                                <div className="flex justify-between text-[10px] text-slate-400">
                                    <span>Budget: ${project.spent.toLocaleString()} / ${project.budget.toLocaleString()}</span>
                                    <span className="flex items-center"><Clock className="w-3 h-3 mr-1" /> Due: {project.deadline}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <button className="w-full mt-4 py-2 text-sm text-indigo-600 font-bold border border-indigo-100 hover:bg-indigo-50 rounded-lg transition-colors">
                    View All Projects
                </button>
            </div>

            {/* Global Expansion Map Placeholder */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-bold text-slate-900 flex items-center">
                        <Globe className="w-5 h-5 mr-2 text-blue-500" />
                        Global Expansion Status
                    </h3>
                    <button className="text-xs text-indigo-600 font-bold hover:underline">View Live Map</button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                        <p className="text-xs text-slate-500 uppercase font-bold">North America</p>
                        <p className="text-lg font-bold text-slate-900">Operational</p>
                        <div className="w-full bg-slate-200 h-1.5 rounded-full mt-2"><div className="bg-green-500 h-1.5 rounded-full w-full"></div></div>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                        <p className="text-xs text-slate-500 uppercase font-bold">EMEA</p>
                        <p className="text-lg font-bold text-slate-900">Scaling</p>
                        <div className="w-full bg-slate-200 h-1.5 rounded-full mt-2"><div className="bg-blue-500 h-1.5 rounded-full w-3/4"></div></div>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                        <p className="text-xs text-slate-500 uppercase font-bold">APAC</p>
                        <p className="text-lg font-bold text-slate-900">Planning</p>
                        <div className="w-full bg-slate-200 h-1.5 rounded-full mt-2"><div className="bg-amber-500 h-1.5 rounded-full w-1/4"></div></div>
                    </div>
                </div>
            </div>
        </div>

        {/* RIGHT COLUMN (1/3) */}
        <div className="space-y-6">
             {/* Organizational Health Radar */}
             <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center">
                    <Target className="w-5 h-5 mr-2 text-rose-500" />
                    Pillar Balance
                </h3>
                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={healthData}>
                            <PolarGrid stroke="#e2e8f0" />
                            <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 10, fontWeight: 'bold' }} />
                            <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                            <Radar name="Score" dataKey="A" stroke="#4f46e5" strokeWidth={2} fill="#4f46e5" fillOpacity={0.5} />
                            <Tooltip />
                        </RadarChart>
                    </ResponsiveContainer>
                </div>
                <div className="text-center mt-2">
                    <p className="text-xs text-slate-500">Holistic Score</p>
                    <p className="text-2xl font-bold text-slate-900">92.1</p>
                </div>
            </div>

            {/* Quick Actions (AdminLTE style list) */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-4 border-b border-slate-100 bg-slate-50/50">
                    <h3 className="font-bold text-slate-900 text-sm">Latest System Events</h3>
                </div>
                <div className="divide-y divide-slate-100">
                    <div className="p-3 flex items-start gap-3 hover:bg-slate-50">
                        <div className="w-2 h-2 rounded-full bg-green-500 mt-1.5"></div>
                        <div>
                            <p className="text-sm font-medium text-slate-800">New Franchise Application</p>
                            <p className="text-xs text-slate-500">2 mins ago • Expansion</p>
                        </div>
                    </div>
                    <div className="p-3 flex items-start gap-3 hover:bg-slate-50">
                        <div className="w-2 h-2 rounded-full bg-blue-500 mt-1.5"></div>
                        <div>
                            <p className="text-sm font-medium text-slate-800">Q3 Financial Report Ready</p>
                            <p className="text-xs text-slate-500">1 hour ago • Finance</p>
                        </div>
                    </div>
                    <div className="p-3 flex items-start gap-3 hover:bg-slate-50">
                        <div className="w-2 h-2 rounded-full bg-purple-500 mt-1.5"></div>
                        <div>
                            <p className="text-sm font-medium text-slate-800">Smart Contract Deployed</p>
                            <p className="text-xs text-slate-500">3 hours ago • Web3</p>
                        </div>
                    </div>
                </div>
                <div className="p-3 bg-slate-50 text-center border-t border-slate-100">
                    <button className="text-xs font-bold text-indigo-600 hover:text-indigo-800">View All Logs</button>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;