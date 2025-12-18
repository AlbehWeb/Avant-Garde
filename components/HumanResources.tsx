import React from 'react';
import { Users, Building, UserPlus, Heart, Search, Filter, MoreHorizontal, MessageCircle, Activity, Zap, Award } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { UserProfile } from '../types';

const moodData = [
  { day: 'Mon', score: 80 },
  { day: 'Tue', score: 82 },
  { day: 'Wed', score: 78 },
  { day: 'Thu', score: 85 },
  { day: 'Fri', score: 88 },
  { day: 'Sat', score: 90 },
  { day: 'Sun', score: 89 },
];

const employees = [
  {
    id: 1,
    name: 'Diabe Soumare',
    role: 'Representante Africa',
    department: 'Operations',
    email: 'diabe@albehge.com',
    phone: '+221 77 435 58 58',
    location: 'Dakar, Senegal',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=150&h=150'
  },
  {
    id: 2,
    name: 'Diocelino Rangel Avalos',
    role: 'CEO CRIAL & CSO Albeh',
    department: 'Sales',
    email: 'drangel@crialmgmt.com',
    phone: '+52 443 271 5965',
    location: 'Michoacan, México',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?fit=crop&w=150&h=150'
  },
  {
    id: 3,
    name: 'Antonio Rubio Aguila',
    role: 'CEO',
    department: 'Executive',
    email: 'antonio@albehge.com',
    phone: '+525553498767',
    location: 'Dubai, UAE',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?fit=crop&w=150&h=150'
  },
  {
    id: 4,
    name: 'Sarah Chen',
    role: 'Head of Product',
    department: 'Product',
    email: 'sarah.chen@albehge.com',
    phone: '+1 415 555 0123',
    location: 'San Francisco, USA',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?fit=crop&w=150&h=150'
  }
];

interface HRProps {
    currentUserMood?: number | null;
    currentUser?: UserProfile | null;
    currentUserPhoto?: string | null;
}

const HumanResources: React.FC<HRProps> = ({ currentUserMood, currentUser, currentUserPhoto }) => {
  const getMoodLabel = (score: number) => {
    if (score >= 90) return { label: 'Peak Performance', color: 'text-emerald-500', bg: 'bg-emerald-50' };
    if (score >= 75) return { label: 'Good Energy', color: 'text-blue-500', bg: 'bg-blue-50' };
    if (score >= 50) return { label: 'Steady', color: 'text-amber-500', bg: 'bg-amber-50' };
    return { label: 'Needs Support', color: 'text-rose-500', bg: 'bg-rose-50' };
  };

  const userMoodStyle = currentUserMood ? getMoodLabel(currentUserMood) : null;

  return (
    <div className="p-8 overflow-auto h-full animate-fade-in bg-slate-50">
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Human Resources & Culture</h1>
          <p className="text-slate-500">Real-time team sentiment and gamification results.</p>
        </div>
        <div className="flex gap-2">
            <div className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center shadow-sm">
                <Award className="w-4 h-4 mr-2" /> Leaderboard Active
            </div>
            <button className="bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 px-4 py-2 rounded-lg text-sm font-medium flex items-center transition-colors">
                <UserPlus className="w-4 h-4 mr-2" /> Add Employee
            </button>
        </div>
      </div>

      {/* Live Mood Board from Intro */}
      {currentUser && currentUserMood !== null && (
          <div className="mb-8 bg-gradient-to-r from-slate-900 to-indigo-900 rounded-xl p-6 text-white shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 p-32 bg-indigo-500/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
              
              <div className="relative z-10 flex justify-between items-center">
                  <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center border border-white/20 overflow-hidden">
                          <img 
                            src={currentUserPhoto || "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex"} 
                            alt="Profile" 
                            className={`w-full h-full object-cover ${currentUserPhoto ? 'transform scale-x-[-1]' : ''}`}
                          />
                      </div>
                      <div>
                          <p className="text-indigo-200 text-xs font-bold uppercase tracking-wider">Current User Status</p>
                          <h3 className="text-xl font-bold flex items-center gap-2">
                              {currentUser.full_name} 
                              <span className={`text-xs px-2 py-0.5 rounded-full bg-white/10 border border-white/20 font-mono ${userMoodStyle?.color.replace('text-', 'text-white ')}`}>
                                  {userMoodStyle?.label} ({currentUserMood}%)
                              </span>
                          </h3>
                      </div>
                  </div>
                  
                  <div className="text-right">
                      <p className="text-indigo-200 text-xs font-bold uppercase tracking-wider mb-1">Daily Challenge</p>
                      <div className="flex items-center justify-end gap-2">
                          <span className="text-emerald-400 font-bold text-lg">+50 XP</span>
                          <span className="text-slate-400 text-sm">vs Sarah Chen</span>
                      </div>
                  </div>
              </div>
          </div>
      )}

      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">Total Team Members</p>
            <h3 className="text-3xl font-bold text-slate-900 mt-1">4</h3>
          </div>
          <div className="bg-blue-50 p-3 rounded-lg text-blue-600">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">Active Departments</p>
            <h3 className="text-3xl font-bold text-slate-900 mt-1">4</h3>
          </div>
          <div className="bg-purple-50 p-3 rounded-lg text-purple-600">
            <Building className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">Avg. Engagement</p>
            <h3 className="text-3xl font-bold text-slate-900 mt-1">92%</h3>
          </div>
          <div className="bg-indigo-50 p-3 rounded-lg text-indigo-600">
            <Zap className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">Wellbeing Score</p>
            <h3 className="text-3xl font-bold text-slate-900 mt-1">85%</h3>
          </div>
          <div className="bg-rose-50 p-3 rounded-lg text-rose-600">
            <Heart className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm min-h-[300px] flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
             <div className="flex items-center space-x-2">
                <Heart className="w-5 h-5 text-rose-500" />
                <h3 className="font-bold text-slate-900">Today's Team Mood</h3>
             </div>
             <span className="text-xs text-slate-400">Live Updates</span>
          </div>
          
          <div className="flex-1 flex flex-col items-center justify-center">
             {currentUserMood ? (
                 <div className="w-full grid grid-cols-2 gap-4">
                     <div className={`p-4 rounded-xl border ${userMoodStyle?.bg} border-opacity-50 flex items-center gap-3`}>
                         <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-lg shadow-sm overflow-hidden">
                             {currentUserPhoto ? (
                                <img src={currentUserPhoto} alt="Me" className="w-full h-full object-cover transform scale-x-[-1]" />
                             ) : (
                                "😎"
                             )}
                         </div>
                         <div>
                             <p className="font-bold text-slate-800">{currentUser?.full_name}</p>
                             <p className="text-xs text-slate-500">Just checked in</p>
                         </div>
                     </div>
                     <div className="p-4 rounded-xl border bg-slate-50 border-slate-100 flex items-center gap-3 opacity-60">
                         <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-lg shadow-sm">
                             🤔
                         </div>
                         <div>
                             <p className="font-bold text-slate-800">Sarah Chen</p>
                             <p className="text-xs text-slate-500">2h ago</p>
                         </div>
                     </div>
                     <div className="p-4 rounded-xl border bg-slate-50 border-slate-100 flex items-center gap-3 opacity-60">
                         <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-lg shadow-sm">
                             🚀
                         </div>
                         <div>
                             <p className="font-bold text-slate-800">Tony Stark</p>
                             <p className="text-xs text-slate-500">4h ago</p>
                         </div>
                     </div>
                 </div>
             ) : (
                <div className="text-center">
                    <Activity className="w-12 h-12 text-slate-300 mb-2 mx-auto" />
                    <p className="text-slate-400 font-medium">No data stream</p>
                </div>
             )}
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm min-h-[300px]">
          <div className="flex items-center space-x-2 mb-6">
             <Activity className="w-5 h-5 text-blue-500" />
             <h3 className="font-bold text-slate-900">Wellbeing Trends (7 Days)</h3>
          </div>
          <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={moodData}>
                    <defs>
                        <linearGradient id="colorMood" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                            <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                        </linearGradient>
                    </defs>
                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
                    <Area type="monotone" dataKey="score" stroke="#4f46e5" strokeWidth={2} fillOpacity={1} fill="url(#colorMood)" />
                </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Employee List */}
      <div className="mb-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input type="text" placeholder="Search employees by name, email, or position..." className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
        </div>
        <div className="flex gap-2">
            <button className="flex items-center px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50">
                <Filter className="w-4 h-4 mr-2" /> All Departments
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {employees.map((emp) => (
            <div key={emp.id} className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 relative group hover:border-indigo-200 transition-all">
                <div className="flex items-start gap-4">
                    <img src={emp.image} alt={emp.name} className="w-16 h-16 rounded-full object-cover border-2 border-slate-100" />
                    <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-slate-900 truncate">{emp.name}</h3>
                        <p className="text-blue-600 text-sm font-medium mb-2">{emp.role}</p>
                        <span className="inline-block px-2 py-0.5 bg-slate-100 text-slate-600 text-xs rounded border border-slate-200">
                            {emp.department}
                        </span>
                    </div>
                    <button className="text-slate-400 hover:text-slate-600">
                        <MoreHorizontal className="w-5 h-5" />
                    </button>
                </div>
                
                <div className="mt-6 space-y-2 text-sm text-slate-500">
                    <p className="flex items-center"><span className="w-4 mr-2">✉️</span> {emp.email}</p>
                    <p className="flex items-center"><span className="w-4 mr-2">📞</span> {emp.phone}</p>
                    <p className="flex items-center"><span className="w-4 mr-2">📍</span> {emp.location}</p>
                </div>
            </div>
        ))}
      </div>
    </div>
  );
};

export default HumanResources;