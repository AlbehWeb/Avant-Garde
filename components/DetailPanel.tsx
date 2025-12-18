import React, { useState, useEffect } from 'react';
import { GraphNode, NodeType, ProjectData } from '../types';
import { X, Globe, User, Briefcase, Sparkles, MapPin, Building2, Activity, RefreshCw, LandPlot, Cpu } from 'lucide-react';
import { generatePartnerProfile } from '../services/geminiService';

interface DetailPanelProps {
  node: GraphNode | null;
  onClose: () => void;
  onGenerateProjects: (node: GraphNode) => void;
  isLoading: boolean;
  associatedProjects?: GraphNode[];
}

const DetailPanel: React.FC<DetailPanelProps> = ({ node, onClose, onGenerateProjects, isLoading, associatedProjects }) => {
  const [partnerBio, setPartnerBio] = useState<string | null>(null);
  const [loadingBio, setLoadingBio] = useState(false);

  useEffect(() => {
    setPartnerBio(null);
    if (node?.type === NodeType.PARTNER) {
        setLoadingBio(true);
        generatePartnerProfile(node.label).then(bio => {
            setPartnerBio(bio);
            setLoadingBio(false);
        });
    }
  }, [node]);

  if (!node) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-slate-600 p-8 text-center bg-black/80 backdrop-blur-xl border-l border-slate-800">
        <div className="p-4 rounded-full bg-slate-900/50 border border-slate-800 mb-4 animate-pulse">
             <Cpu size={32} className="text-slate-500" />
        </div>
        <p className="text-lg font-mono text-slate-400 uppercase tracking-widest">System Idle</p>
        <p className="text-xs text-slate-600 mt-2 font-mono">Select a data node to initialize scan.</p>
      </div>
    );
  }

  const getIcon = () => {
    switch (node.type) {
      case NodeType.COMPANY: return <Globe className="text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]" size={24} />;
      case NodeType.CONTINENT: return <LandPlot className="text-amber-500 drop-shadow-[0_0_10px_rgba(245,158,11,0.8)]" size={24} />;
      case NodeType.COUNTRY: return <MapPin className="text-emerald-500 drop-shadow-[0_0_10px_rgba(16,185,129,0.8)]" size={24} />;
      case NodeType.PARTNER: return <User className="text-blue-500 drop-shadow-[0_0_10px_rgba(59,130,246,0.8)]" size={24} />;
      case NodeType.PROJECT: return <Briefcase className="text-pink-500 drop-shadow-[0_0_10px_rgba(236,72,153,0.8)]" size={24} />;
      default: return <Activity className="text-slate-500" size={24} />;
    }
  };

  const renderContent = () => {
    if (node.type === NodeType.COMPANY) {
        return (
            <div className="space-y-6">
                <p className="text-slate-300 leading-relaxed font-light text-sm border-l-2 border-slate-700 pl-4">
                    Albeh Global Enterprises es una corporación multinacional líder en gestión de proyectos estratégicos,
                    infraestructura y comercio internacional.
                </p>
                <div className="grid grid-cols-2 gap-3 mt-4">
                    <div className="bg-slate-900/50 p-4 rounded border border-slate-800 hover:border-white/20 transition duration-300">
                        <span className="block text-[10px] text-slate-500 uppercase tracking-widest font-mono mb-1">Scope</span>
                        <span className="text-lg font-bold text-white font-mono">GLOBAL</span>
                    </div>
                    <div className="bg-slate-900/50 p-4 rounded border border-slate-800 hover:border-white/20 transition duration-300">
                        <span className="block text-[10px] text-slate-500 uppercase tracking-widest font-mono mb-1">Nodes</span>
                        <span className="text-lg font-bold text-white font-mono">24</span>
                    </div>
                </div>
            </div>
        );
    }

    if (node.type === NodeType.CONTINENT) {
        return (
            <div className="space-y-6">
                 <p className="text-slate-300 text-sm font-light">
                    Región operativa estratégica: <span className="text-amber-500 font-medium">{node.label}</span>.
                </p>
                <div className="h-px w-full bg-gradient-to-r from-transparent via-amber-900 to-transparent"></div>
                <p className="text-xs text-slate-500 font-mono">
                    // DIVISION_STATUS: ACTIVE<br/>
                    // COMPLIANCE: 100%<br/>
                    // SYNC_RATE: HIGH
                </p>
            </div>
        );
    }

    if (node.type === NodeType.COUNTRY) {
        return (
            <div className="space-y-6">
                <p className="text-slate-300 text-sm font-light">
                    Sede nacional identificada: <span className="text-emerald-400 font-medium">{node.label}</span>.
                </p>
                
                <div className="bg-slate-900/80 rounded border border-emerald-500/30 p-4 relative overflow-hidden group">
                    <div className="absolute inset-0 bg-emerald-500/5 opacity-0 group-hover:opacity-100 transition duration-500"></div>
                    <h4 className="text-xs font-bold text-emerald-400 mb-3 uppercase tracking-widest flex items-center gap-2 font-mono">
                        <Sparkles size={12}/>
                        Gemini AI Protocol
                    </h4>
                    <p className="text-[10px] text-slate-400 mb-4 font-mono leading-relaxed">
                        Initiate generative sequence to identify potential business vectors in this sector.
                    </p>
                    <button 
                        onClick={() => onGenerateProjects(node)}
                        disabled={isLoading}
                        className={`w-full py-2 px-4 rounded border font-mono text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all
                            ${isLoading 
                                ? 'bg-slate-800 border-slate-700 text-slate-500 cursor-not-allowed' 
                                : 'bg-emerald-950/50 border-emerald-500/50 text-emerald-400 hover:bg-emerald-900/50 hover:text-emerald-300 hover:shadow-[0_0_15px_rgba(16,185,129,0.2)]'
                            }`}
                    >
                        {isLoading ? (
                            <>
                                <RefreshCw className="animate-spin" size={12}/>
                                Processing...
                            </>
                        ) : (
                            <>
                                <Briefcase size={12}/>
                                Generate Data
                            </>
                        )}
                    </button>
                </div>

                {associatedProjects && associatedProjects.length > 0 && (
                    <div className="pt-4 border-t border-slate-800/50">
                        <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3 font-mono">
                          Linked Projects ({associatedProjects.length})
                        </h4>
                        <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-slate-800">
                          {associatedProjects.map(projNode => {
                            const details = projNode.details as ProjectData;
                            return (
                              <div key={projNode.id} className="bg-slate-900/40 p-3 rounded border border-slate-800 hover:border-pink-500/30 transition group">
                                <div className="flex justify-between items-start mb-2">
                                    <h5 className="text-xs font-bold text-pink-400 font-mono group-hover:text-pink-300 transition-colors">{details?.name || projNode.label}</h5>
                                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-pink-950/30 text-pink-300 border border-pink-900/50 uppercase tracking-wider">
                                      {details?.status}
                                    </span>
                                </div>
                                <p className="text-[10px] text-slate-400 mb-3 leading-relaxed border-l border-slate-700 pl-2">
                                    {details?.description}
                                </p>
                                <div className="flex items-center justify-between text-[9px] font-mono text-slate-500 bg-black/20 p-1.5 rounded">
                                    <span className="uppercase">{details?.sector}</span>
                                    <span className="text-emerald-400">{details?.budget}</span>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                    </div>
                )}
            </div>
        );
    }

    if (node.type === NodeType.PARTNER) {
        return (
            <div className="space-y-4">
                <div className="p-4 bg-slate-900/50 rounded border border-blue-900/50 relative">
                     {/* Decorative corners */}
                    <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-blue-500"></div>
                    <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-blue-500"></div>
                    <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-blue-500"></div>
                    <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-blue-500"></div>

                    <h4 className="text-[10px] text-blue-400 uppercase tracking-widest font-mono mb-3">Executive Profile</h4>
                    {loadingBio ? (
                        <div className="animate-pulse space-y-2">
                            <div className="h-1 bg-slate-800 rounded w-3/4"></div>
                            <div className="h-1 bg-slate-800 rounded w-full"></div>
                            <div className="h-1 bg-slate-800 rounded w-5/6"></div>
                        </div>
                    ) : (
                        <p className="text-sm text-slate-300 leading-relaxed font-light italic border-l-2 border-blue-900 pl-3">
                            "{partnerBio || node.description}"
                        </p>
                    )}
                </div>
                <div className="flex items-center gap-2 text-[10px] text-slate-500 mt-4 font-mono uppercase">
                   <Building2 size={12} />
                   <span>Authorized Affiliate</span>
                </div>
            </div>
        );
    }

    if (node.type === NodeType.PROJECT) {
        const data = node.details as ProjectData;
        return (
            <div className="space-y-5">
                <div className="flex items-center gap-2">
                     <div className="w-2 h-2 rounded-full bg-pink-500 animate-pulse"></div>
                     <span className="text-xs font-mono text-pink-400 uppercase tracking-widest">{data?.status || 'Active'}</span>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed font-light">
                    {node.description}
                </p>
                
                <div className="grid grid-cols-1 gap-3 mt-4">
                     <div className="flex justify-between items-center p-3 bg-slate-900/50 rounded border border-slate-800">
                        <span className="text-[10px] text-slate-500 font-mono uppercase">Budget Alloc</span>
                        <span className="text-sm font-mono text-emerald-400">{data?.budget || 'N/A'}</span>
                     </div>
                     <div className="flex justify-between items-center p-3 bg-slate-900/50 rounded border border-slate-800">
                        <span className="text-[10px] text-slate-500 font-mono uppercase">Sector ID</span>
                        <span className="text-sm font-mono text-indigo-400">{data?.sector || 'General'}</span>
                     </div>
                </div>
            </div>
        )
    }

    return <p className="text-slate-400">{node.description}</p>;
  };

  return (
    <div className="h-full flex flex-col bg-black/80 backdrop-blur-xl border-l border-slate-800 shadow-[0_0_50px_rgba(0,0,0,0.5)] w-full max-w-md relative z-30 transition-transform duration-300">
      {/* Header */}
      <div className="p-6 border-b border-slate-800 flex items-start justify-between bg-gradient-to-r from-slate-900/50 to-transparent">
        <div className="flex items-center gap-4">
            <div className="p-3 bg-slate-900 rounded border border-slate-700 shadow-inner">
                {getIcon()}
            </div>
            <div>
                <h2 className="text-lg font-bold text-white leading-tight font-sans tracking-tight">{node.label}</h2>
                <span className="text-[10px] font-mono font-medium text-slate-500 uppercase tracking-widest">{node.type} NODE</span>
            </div>
        </div>
        <button 
          onClick={onClose}
          className="p-2 hover:bg-slate-800 rounded text-slate-500 hover:text-white transition"
        >
          <X size={18} />
        </button>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-slate-800">
        {renderContent()}
      </div>

      {/* Footer Decoration */}
      <div className="p-4 border-t border-slate-800 bg-slate-950/30">
        <div className="flex items-center justify-between text-[10px] text-slate-600 font-mono uppercase tracking-widest">
            <span>SECURE CONNECTION</span>
            <div className="flex gap-1">
                <span className="w-1 h-3 bg-slate-700"></span>
                <span className="w-1 h-3 bg-slate-700"></span>
                <span className="w-1 h-3 bg-slate-600 animate-pulse"></span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default DetailPanel;