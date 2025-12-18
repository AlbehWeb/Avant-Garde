import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  RefreshCw, 
  Plus, 
  Minus, 
  Move,
  Loader2,
  X,
  Save,
  Search,
  CheckCircle,
  Network
} from 'lucide-react';
import { GraphNode, NodeType, ERPEntity } from '../types';
import DetailPanel from './DetailPanel';
import { generateProjectsForLocation } from '../services/geminiService';
import { fetchGraphData, postNewEntity } from '../services/api';
import { transformERPtoGraph } from '../services/adapter';

// --- UTILS FOR ORBITAL LAYOUT ---

const getOrbitRadius = (orbitIndex: number) => {
    const orbits = [0, 220, 450, 650, 850]; 
    return orbits[orbitIndex] || 900;
};

const getNodeOrbitIndex = (type: NodeType): number => {
    switch (type) {
        case NodeType.COMPANY: return 0; // Sun/Center
        case NodeType.MODULE: return 1;
        case NodeType.CONTINENT: return 1;
        case NodeType.COUNTRY: return 2;
        case NodeType.CITY: return 3;
        case NodeType.PARTNER: return 3;
        case NodeType.PROJECT: return 4;
        default: return 3;
    }
};

// --- TYPES & INTERFACES ---

interface CalculatedNode extends GraphNode {
    x: number;
    y: number;
    orbitIndex: number;
    angle: number;
}

// --- MODAL COMPONENT (MATCHING IMAGE 3) ---

const AddEntryModal = ({ 
    isOpen, 
    onClose, 
    onSubmit, 
    nodes 
}: { 
    isOpen: boolean; 
    onClose: () => void; 
    onSubmit: (data: any) => void;
    nodes: GraphNode[];
}) => {
    const [type, setType] = useState<NodeType>(NodeType.PROJECT);
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [parentId, setParentId] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    if (!isOpen) return null;

    const handleSubmit = async () => {
        setIsSubmitting(true);
        await onSubmit({ type, name, description, parent_id: parentId, status: 'Active' });
        setIsSubmitting(false);
        onClose();
        // Reset form
        setName('');
        setDescription('');
        setParentId('');
    };

    const typeOptions = [
        { id: NodeType.PARTNER, label: 'Contact / Partner' },
        { id: NodeType.PROJECT, label: 'Project' },
        { id: NodeType.COUNTRY, label: 'Subsidiary / Hub' },
        { id: NodeType.COMPANY, label: 'Ext. Entity' },
    ];

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm animate-fade-in">
            <div className="bg-[#0b1221] w-full max-w-2xl rounded-xl border border-slate-700 shadow-2xl overflow-hidden">
                {/* Header */}
                <div className="px-6 py-4 border-b border-slate-700 flex justify-between items-center bg-[#0f172a]">
                    <div className="flex items-center gap-2 text-white">
                        <Plus className="text-emerald-500 w-5 h-5" />
                        <h2 className="text-lg font-bold tracking-wider">REGISTER NEW ENTRY</h2>
                    </div>
                    <button onClick={onClose} className="text-slate-400 hover:text-white">
                        <X size={20} />
                    </button>
                </div>

                {/* Body */}
                <div className="p-8 space-y-6">
                    
                    {/* Entity Type Selection */}
                    <div>
                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Entity Type</label>
                        <div className="grid grid-cols-2 gap-4">
                            {typeOptions.map(opt => (
                                <button
                                    key={opt.id}
                                    onClick={() => setType(opt.id)}
                                    className={`px-4 py-3 rounded border text-left text-sm font-medium transition-all
                                        ${type === opt.id 
                                            ? 'bg-emerald-900/20 border-emerald-500 text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.2)]' 
                                            : 'bg-[#151e32] border-slate-700 text-slate-400 hover:border-slate-500'
                                        }`}
                                >
                                    {opt.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Name Input */}
                    <div>
                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Name / Label</label>
                        <input 
                            type="text" 
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g., New Solar Initiative or John Doe"
                            className="w-full bg-[#151e32] border border-slate-700 rounded p-3 text-white focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-colors placeholder-slate-600"
                        />
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Description / Role</label>
                        <textarea 
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            rows={3}
                            placeholder="Brief description of role, scope, or objective..."
                            className="w-full bg-[#151e32] border border-slate-700 rounded p-3 text-white focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-colors placeholder-slate-600 resize-none"
                        />
                    </div>

                    {/* Parent Link */}
                    <div>
                         <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                            <Network size={14} /> Link to Connection
                         </label>
                         <div className="relative">
                             <select 
                                value={parentId} 
                                onChange={(e) => setParentId(e.target.value)}
                                className="w-full bg-[#151e32] border border-slate-700 rounded p-3 text-white focus:border-emerald-500 focus:outline-none appearance-none"
                             >
                                 <option value="">Select a parent node...</option>
                                 {nodes.map(n => (
                                     <option key={n.id} value={n.id}>{n.label} ({n.type})</option>
                                 ))}
                             </select>
                             <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">▼</div>
                         </div>
                         <p className="text-[10px] text-slate-500 mt-2">* This establishes the primary connection in the network.</p>
                    </div>

                </div>

                {/* Footer */}
                <div className="px-8 py-6 bg-[#0b1221] border-t border-slate-800 flex justify-end gap-4">
                    <button 
                        onClick={onClose}
                        className="px-6 py-2 text-sm font-bold text-slate-400 hover:text-white transition-colors"
                    >
                        CANCEL
                    </button>
                    <button 
                        onClick={handleSubmit}
                        disabled={!name || !parentId || isSubmitting}
                        className={`px-8 py-2 bg-emerald-700 hover:bg-emerald-600 text-white rounded font-bold text-sm tracking-wide shadow-lg transition-all flex items-center gap-2
                            ${(!name || !parentId) ? 'opacity-50 cursor-not-allowed' : ''}
                        `}
                    >
                        {isSubmitting ? <Loader2 className="animate-spin w-4 h-4" /> : <Save className="w-4 h-4" />}
                        REGISTER
                    </button>
                </div>
            </div>
        </div>
    );
};

// --- 3D NODE COMPONENT (PLANETARY STYLE) ---

const NodeComponent: React.FC<{ 
    node: CalculatedNode; 
    selectedNode: GraphNode | null; 
    onClick: (node: GraphNode) => void;
}> = ({ node, selectedNode, onClick }) => {
    const isSelected = selectedNode?.id === node.id;
    
    // Visual logic mapping to Image references
    const isSun = node.type === NodeType.COMPANY;
    const isPlanet = node.type === NodeType.CONTINENT;
    const isMoon = node.type === NodeType.COUNTRY || node.type === NodeType.CITY;
    
    // Gradient definitions based on type
    const getGradient = () => {
        if (isSun) return 'radial-gradient(circle at 30% 30%, #ffffff, #e2e8f0, #94a3b8)'; // White/Silver Sun
        if (node.type === NodeType.CONTINENT) return 'radial-gradient(circle at 30% 30%, #fbbf24, #d97706, #78350f)'; // Golden Orange
        if (node.type === NodeType.COUNTRY) return 'radial-gradient(circle at 30% 30%, #34d399, #059669, #064e3b)'; // Emerald
        if (node.type === NodeType.CITY) return 'radial-gradient(circle at 30% 30%, #22d3ee, #0891b2, #164e63)'; // Cyan
        if (node.type === NodeType.PROJECT) return 'radial-gradient(circle at 30% 30%, #818cf8, #4f46e5, #312e81)'; // Indigo
        return 'radial-gradient(circle at 30% 30%, #94a3b8, #475569, #1e293b)'; // Grey default
    };

    const sizePx = isSun ? 60 : isPlanet ? 45 : isMoon ? 25 : 20;
    const hasRing = isPlanet || isSun; // Only large bodies have rings in the ref image

    return (
        <div 
            onClick={(e) => { e.stopPropagation(); onClick(node); }}
            className="absolute flex flex-col items-center justify-center cursor-pointer group z-20"
            style={{ 
                transform: `translate(${node.x}px, ${node.y}px) translate(-50%, -50%)`,
                transition: 'transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)'
            }}
        >
            {/* 3D Sphere Representation */}
            <div 
                className={`
                    relative rounded-full
                    shadow-[0_0_20px_rgba(0,0,0,0.8)]
                    transition-all duration-300
                    ${isSelected ? 'scale-125 z-50' : 'group-hover:scale-110'}
                    ${node.isPulsing ? 'animate-pulse shadow-[0_0_30px_rgba(239,68,68,0.6)]' : ''}
                `}
                style={{ 
                    width: sizePx, 
                    height: sizePx,
                    background: getGradient(),
                    boxShadow: isSelected ? '0 0 30px rgba(255,255,255,0.4), inset 0 0 20px rgba(0,0,0,0.5)' : 'inset -5px -5px 15px rgba(0,0,0,0.6)'
                }}
            >
                {/* Orbital Ring (Saturn style) for specific nodes */}
                {hasRing && (
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[160%] h-[160%] rounded-full border border-white/20 shadow-[0_0_10px_rgba(255,255,255,0.1)] pointer-events-none"
                         style={{ transform: 'translate(-50%, -50%) rotateX(70deg)' }}>
                         {/* Additional Ring Detail */}
                         <div className="absolute top-0 left-0 w-full h-full rounded-full border border-white/10" style={{ transform: 'scale(0.8)' }}></div>
                    </div>
                )}
                
                {/* Glow Effect behind */}
                <div 
                    className="absolute inset-0 rounded-full blur-xl -z-10 opacity-40"
                    style={{ background: getGradient() }}
                ></div>
            </div>

            {/* Futuristic Label Box */}
            <div className={`
                mt-4 px-3 py-1 bg-[#0f172a]/90 border border-indigo-500/30 rounded
                text-[10px] text-indigo-100 font-bold font-mono tracking-wider whitespace-nowrap shadow-xl backdrop-blur-md
                transition-all duration-300 relative
                ${isSelected ? 'opacity-100 translate-y-1 bg-indigo-950 border-indigo-400' : 'opacity-80 group-hover:opacity-100'}
            `}>
                {node.label}
                {/* Tiny deco line */}
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-3 bg-indigo-500/20"></div>
            </div>
        </div>
    );
};

// --- MAIN COMPONENT ---

const GalacticHub: React.FC = () => {
  const [nodes, setNodes] = useState<GraphNode[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedNode, setSelectedNode] = useState<GraphNode | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('ALL');
  const [loadingAction, setLoadingAction] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Pan & Zoom State
  const [viewState, setViewState] = useState({ x: 0, y: 0, scale: 0.85 }); // Start slightly zoomed out
  const [isDragging, setIsDragging] = useState(false);
  const [lastMousePos, setLastMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  // Rotation for idle animation
  const [rotation, setRotation] = useState(0);

  const loadData = async () => {
      try {
          const rawData = await fetchGraphData();
          const graphNodes = transformERPtoGraph(rawData);
          setNodes(graphNodes);
          setLoading(false);
      } catch (error) {
          console.error("Failed to fetch graph data", error);
          setLoading(false);
      }
  };

  useEffect(() => {
      loadData();
  }, []);

  useEffect(() => {
    let frameId: number;
    const animate = () => {
      setRotation(r => (r + 0.015) % 360); // Slower, majestic rotation
      frameId = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(frameId);
  }, []);

  // --- MOUSE HANDLERS (Pan/Zoom) ---
  const handleWheel = (e: React.WheelEvent) => {
    const scaleFactor = 0.001;
    const newScale = Math.min(Math.max(0.3, viewState.scale - e.deltaY * scaleFactor), 4);
    setViewState(prev => ({ ...prev, scale: newScale }));
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    setIsDragging(true);
    setLastMousePos({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const dx = e.clientX - lastMousePos.x;
    const dy = e.clientY - lastMousePos.y;
    setViewState(prev => ({ ...prev, x: prev.x + dx, y: prev.y + dy }));
    setLastMousePos({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUp = () => setIsDragging(false);
  const zoomIn = () => setViewState(p => ({ ...p, scale: Math.min(p.scale + 0.2, 3) }));
  const zoomOut = () => setViewState(p => ({ ...p, scale: Math.max(p.scale - 0.2, 0.2) }));
  const resetView = () => setViewState({ x: 0, y: 0, scale: 0.85 });

  const handleModalSubmit = async (data: any) => {
      try {
          await postNewEntity(data);
          await loadData();
      } catch (e) {
          console.error("Failed to create entity", e);
      }
  };

  // --- SMART IMPORT (GEMINI) ---
  const handleGenerateProjects = async (parentNode: GraphNode) => {
    if (loadingAction) return;
    setLoadingAction(true);
    try {
        const newProjectsData = await generateProjectsForLocation(parentNode.label);
        const promises = newProjectsData.map(p => postNewEntity({
            type: NodeType.PROJECT,
            name: p.name || 'New Project',
            parent_id: parentNode.id,
            description: p.description,
            status: p.status === 'Crisis' ? 'Crisis' : 'Active',
            metadata: { budget: p.budget, sector: p.sector }
        }));
        await Promise.all(promises);
        await loadData();
    } catch (e) {
        console.error("Smart Import Failed", e);
    } finally {
        setLoadingAction(false);
    }
  };

  const processedNodes = useMemo(() => {
    const filtered = nodes.filter(node => {
        if (activeFilter === 'ALL') return true;
        if (node.type === NodeType.COMPANY) return true; // Always show sun
        return node.type === activeFilter;
    });

    const groups: Record<number, GraphNode[]> = {};
    filtered.forEach(n => {
        const idx = getNodeOrbitIndex(n.type);
        if (!groups[idx]) groups[idx] = [];
        groups[idx].push(n);
    });

    const results: CalculatedNode[] = [];
    
    Object.entries(groups).forEach(([idxStr, groupNodes]) => {
        const idx = parseInt(idxStr);
        const radius = getOrbitRadius(idx);
        const angleStep = (2 * Math.PI) / groupNodes.length;
        // Shift rotation for variety per orbit
        const orbitOffset = (rotation * (idx % 2 === 0 ? 1 : -0.6)) * (Math.PI / 180);

        groupNodes.forEach((node, i) => {
            const angle = i * angleStep + orbitOffset;
            results.push({
                ...node,
                orbitIndex: idx,
                angle: angle,
                x: radius * Math.cos(angle),
                y: radius * Math.sin(angle)
            });
        });
    });
    return results;
  }, [nodes, activeFilter, rotation]);

  // Filter Categories
  const filterTabs = [
      { id: 'ALL', label: 'Network' },
      { id: NodeType.CONTINENT, label: 'Geography' },
      { id: NodeType.COUNTRY, label: 'Corporate' },
      { id: NodeType.PROJECT, label: 'Activos' },
  ];

  const associatedProjects = selectedNode 
    ? nodes.filter(n => n.parentId === selectedNode.id)
    : [];

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#020617] text-white flex select-none">
      
      {/* Deep Space Background */}
      <div className="absolute inset-0 pointer-events-none z-0 bg-[#020617]">
          {/* Subtle Stars */}
          <div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'radial-gradient(white 1px, transparent 1px)', backgroundSize: '50px 50px' }}></div>
          {/* Nebula Effects */}
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-indigo-900/10 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-emerald-900/10 rounded-full blur-[100px]"></div>
      </div>

      {/* --- CANVAS LAYER --- */}
      <div 
        ref={containerRef}
        className="absolute inset-0 z-10 cursor-grab active:cursor-grabbing flex items-center justify-center"
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <div 
            className="relative w-0 h-0"
            style={{ 
                transform: `translate(${viewState.x}px, ${viewState.y}px) scale(${viewState.scale})`,
                transition: isDragging ? 'none' : 'transform 0.1s linear'
            }}
        >
            {/* SVG Lines Layer (Links) */}
            <svg className="absolute overflow-visible pointer-events-none" style={{ left: 0, top: 0 }}>
                 <defs>
                    <linearGradient id="linkGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.2" />
                        <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.1" />
                        <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.2" />
                    </linearGradient>
                 </defs>

                 {/* Orbits (Faint rings) */}
                 {[220, 450, 650, 850].map((r, i) => (
                     <circle 
                        key={i} cx="0" cy="0" r={r} 
                        fill="none" stroke="#ffffff" strokeOpacity="0.03" strokeWidth="1"
                     />
                 ))}

                 {/* Connection Lines */}
                 {processedNodes.map(node => {
                     if (!node.parentId) return null;
                     const parent = processedNodes.find(p => p.id === node.parentId);
                     if (!parent) return null;
                     return (
                         <line 
                            key={`link-${node.id}`}
                            x1={parent.x} y1={parent.y}
                            x2={node.x} y2={node.y}
                            stroke="url(#linkGrad)" strokeWidth="1.5"
                         />
                     );
                 })}
            </svg>

            {/* Nodes */}
            {processedNodes.map(node => (
                <NodeComponent 
                    key={node.id} 
                    node={node} 
                    selectedNode={selectedNode}
                    onClick={setSelectedNode}
                />
            ))}
        </div>
      </div>

      {/* --- HUD UI LAYERS --- */}

      {/* 1. Header Filters (Top) */}
      <div className="absolute top-0 left-0 right-0 z-30 p-6 flex justify-between pointer-events-none">
          <div className="flex gap-4 pointer-events-auto">
             <div className="bg-[#0f172a] border border-slate-700/50 rounded flex p-1 shadow-2xl">
                {filterTabs.map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveFilter(tab.id)}
                        className={`px-4 py-2 rounded text-[10px] font-bold uppercase tracking-widest transition-all border border-transparent flex items-center gap-2 ${
                            activeFilter === tab.id 
                            ? 'bg-emerald-950/50 text-emerald-400 border-emerald-900 shadow-inner' 
                            : 'text-slate-400 hover:text-white hover:bg-white/5'
                        }`}
                    >
                        {tab.label}
                    </button>
                ))}
             </div>
             
             {/* ADD ENTRY BUTTON (Triggers Modal) */}
             <button 
                onClick={() => setIsModalOpen(true)}
                className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded border border-emerald-400/50 font-bold text-[10px] uppercase tracking-widest shadow-[0_0_15px_rgba(16,185,129,0.4)] flex items-center gap-2 transition-all"
             >
                <Plus size={14} /> Add Entry
             </button>
          </div>

          <div className="pointer-events-auto flex items-center gap-3">
              <div className="bg-black/40 backdrop-blur border border-emerald-900/50 rounded-full px-4 py-1 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]"></div>
                  <span className="text-[10px] font-mono text-emerald-500 tracking-widest">SYSTEM ONLINE</span>
              </div>
              <button onClick={loadData} className="p-2 bg-[#0f172a] border border-slate-700 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition-colors">
                  <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
              </button>
          </div>
      </div>

      {/* 2. Zoom Controls (Bottom Right) */}
      <div className="absolute bottom-8 right-8 z-30 flex flex-col gap-2 pointer-events-auto">
          <button onClick={zoomIn} className="w-10 h-10 bg-[#0f172a] hover:bg-slate-800 text-white rounded border border-slate-700 flex items-center justify-center transition-all">
              <Plus size={18} />
          </button>
          <button onClick={zoomOut} className="w-10 h-10 bg-[#0f172a] hover:bg-slate-800 text-white rounded border border-slate-700 flex items-center justify-center transition-all">
              <Minus size={18} />
          </button>
          <button onClick={resetView} className="w-10 h-10 bg-[#0f172a] hover:bg-slate-800 text-indigo-400 rounded border border-slate-700 flex items-center justify-center transition-all">
              <Move size={18} />
          </button>
      </div>

      {/* 3. Loading Overlay */}
      {loading && nodes.length === 0 && (
          <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#020617] bg-opacity-95 backdrop-blur-sm">
              <div className="relative">
                  <div className="w-16 h-16 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-8 h-8 bg-indigo-500 rounded-full animate-pulse shadow-[0_0_20px_rgba(99,102,241,0.5)]"></div>
                  </div>
              </div>
              <p className="text-indigo-400 font-mono text-xs tracking-[0.2em] mt-6 animate-pulse">INITIALIZING NEURAL LINK...</p>
          </div>
      )}

      {/* 4. Detail Panel (Right) */}
      {selectedNode && (
          <div className="absolute top-20 right-8 bottom-8 z-40 w-[400px] shadow-2xl animate-slide-in-right">
              <DetailPanel 
                  node={selectedNode} 
                  onClose={() => setSelectedNode(null)}
                  onGenerateProjects={handleGenerateProjects}
                  isLoading={loadingAction}
                  associatedProjects={associatedProjects}
              />
          </div>
      )}

      {/* 5. ADD ENTRY MODAL */}
      <AddEntryModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleModalSubmit}
        nodes={nodes}
      />

    </div>
  );
};

export default GalacticHub;