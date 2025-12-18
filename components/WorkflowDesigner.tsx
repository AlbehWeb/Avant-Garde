import React from 'react';
import { 
  Database, 
  Cpu, 
  Layout, 
  UserCheck, 
  Zap, 
  ArrowRight,
  GitBranch,
  ShieldCheck,
  Globe
} from 'lucide-react';

const WorkflowDesigner: React.FC = () => {
  return (
    <div className="p-8 overflow-auto h-full animate-fade-in bg-slate-50">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold text-slate-900">Avant Garde 360° Operational Flow</h1>
        <p className="text-slate-500 mt-2 max-w-2xl mx-auto">
          Visualizing the logic of SynergyOS: From raw data ingestion to C-Suite strategic execution.
        </p>
      </div>

      <div className="max-w-6xl mx-auto">
        
        {/* PHASE 1: INPUT */}
        <div className="flex justify-center mb-12">
            <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-slate-400 to-slate-300 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative px-8 py-6 bg-white ring-1 ring-slate-900/5 rounded-xl leading-none flex items-center space-x-6 w-[600px] justify-between">
                    <div className="text-center">
                        <div className="bg-blue-100 p-3 rounded-full inline-block mb-2"><Database className="w-6 h-6 text-blue-600" /></div>
                        <p className="font-bold text-slate-800 text-sm">Legacy Data</p>
                        <p className="text-[10px] text-slate-500">ERP, CRM, HRIS</p>
                    </div>
                    <div className="text-center">
                        <div className="bg-emerald-100 p-3 rounded-full inline-block mb-2"><Globe className="w-6 h-6 text-emerald-600" /></div>
                        <p className="font-bold text-slate-800 text-sm">Real-time Data</p>
                        <p className="text-[10px] text-slate-500">IoT, Market API, Web3</p>
                    </div>
                    <div className="text-center">
                        <div className="bg-purple-100 p-3 rounded-full inline-block mb-2"><Globe className="w-6 h-6 text-purple-600" /></div>
                        <p className="font-bold text-slate-800 text-sm">Unstructured</p>
                        <p className="text-[10px] text-slate-500">Voice, Email, Social</p>
                    </div>
                </div>
                {/* Connector Line */}
                <div className="absolute left-1/2 -bottom-12 w-0.5 h-12 bg-slate-300 transform -translate-x-1/2"></div>
                <div className="absolute left-1/2 -bottom-12 transform -translate-x-1/2 translate-y-1/2 bg-white border border-slate-300 px-2 py-1 rounded text-[10px] text-slate-500">Ingestion</div>
            </div>
        </div>

        {/* PHASE 2: PROCESSING (AI CORE) */}
        <div className="flex justify-center mb-12">
            <div className="relative group w-[700px]">
                <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl blur opacity-40 group-hover:opacity-75 transition duration-200"></div>
                <div className="relative px-8 py-8 bg-slate-900 rounded-xl flex flex-col items-center text-center text-white">
                    <Cpu className="w-12 h-12 text-indigo-400 mb-4 animate-pulse" />
                    <h3 className="text-xl font-bold mb-2">Synergy AI Core</h3>
                    <p className="text-slate-400 text-sm max-w-md">Processing Engine & Digital Twin Simulation</p>
                    
                    <div className="grid grid-cols-3 gap-8 mt-6 w-full">
                        <div className="bg-white/10 p-3 rounded-lg border border-white/10">
                            <p className="text-xs font-bold text-indigo-300">Analysis</p>
                            <p className="text-[10px] text-slate-400">Pattern Recognition</p>
                        </div>
                        <div className="bg-white/10 p-3 rounded-lg border border-white/10">
                            <p className="text-xs font-bold text-purple-300">Synthesis</p>
                            <p className="text-[10px] text-slate-400">Knowledge Graph</p>
                        </div>
                        <div className="bg-white/10 p-3 rounded-lg border border-white/10">
                            <p className="text-xs font-bold text-pink-300">Prediction</p>
                            <p className="text-[10px] text-slate-400">Scenario Modeling</p>
                        </div>
                    </div>
                </div>
                {/* Connector Line */}
                <div className="absolute left-1/2 -bottom-12 w-0.5 h-12 bg-indigo-500 transform -translate-x-1/2"></div>
            </div>
        </div>

        {/* PHASE 3: INTERFACE (GALACTIC HUB) */}
        <div className="flex justify-center mb-12">
            <div className="relative group w-full max-w-4xl">
                <div className="bg-white border-2 border-indigo-100 rounded-2xl p-8 shadow-xl relative">
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-white px-4 text-indigo-600 font-bold text-sm uppercase tracking-widest">Galactic Hub Interface</div>
                    
                    <div className="grid grid-cols-3 gap-6 text-center">
                        {/* 6 Pillars Representation */}
                        <div className="col-span-3 grid grid-cols-6 gap-2 mb-6">
                            {['HR', 'Brand', 'Infra', 'Web3', 'Gov', 'Expand'].map((p, i) => (
                                <div key={i} className="bg-slate-50 border border-slate-200 py-2 rounded text-xs font-bold text-slate-600">{p}</div>
                            ))}
                        </div>

                        <div className="col-span-3 flex justify-center items-center gap-8">
                            <div className="flex flex-col items-center">
                                <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-blue-500 rounded-full flex items-center justify-center text-white shadow-lg mb-2">
                                    <Layout className="w-8 h-8" />
                                </div>
                                <p className="font-bold text-slate-800">Visualization</p>
                                <p className="text-xs text-slate-500">Dashboards & VR</p>
                            </div>
                            
                            <ArrowRight className="text-slate-300 w-8 h-8" />

                            <div className="flex flex-col items-center">
                                <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-full flex items-center justify-center text-white shadow-lg mb-2">
                                    <UserCheck className="w-8 h-8" />
                                </div>
                                <p className="font-bold text-slate-800">C-Suite Decision</p>
                                <p className="text-xs text-slate-500">Strategy & Governance</p>
                            </div>

                            <ArrowRight className="text-slate-300 w-8 h-8" />

                            <div className="flex flex-col items-center">
                                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center text-white shadow-lg mb-2">
                                    <Zap className="w-8 h-8" />
                                </div>
                                <p className="font-bold text-slate-800">Execution</p>
                                <p className="text-xs text-slate-500">Automated Actions</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* FEEDBACK LOOP */}
        <div className="relative h-12 w-full max-w-4xl mx-auto border-l-2 border-b-2 border-r-2 border-slate-300 rounded-b-3xl border-dashed opacity-50">
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 translate-y-1/2 bg-slate-50 px-4 text-xs text-slate-500 uppercase tracking-widest font-bold">
                Continuous Learning Loop
            </div>
        </div>
        <div className="flex justify-between w-full max-w-4xl mx-auto mt-2">
             <div className="text-center w-12"><ArrowRight className="w-4 h-4 text-slate-400 transform -rotate-90" /></div>
             <div className="text-center w-12"><ArrowRight className="w-4 h-4 text-slate-400 transform rotate-90" /></div>
        </div>

      </div>
    </div>
  );
};

export default WorkflowDesigner;