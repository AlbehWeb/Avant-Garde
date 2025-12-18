import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  Plus, 
  Calendar, 
  CheckCircle, 
  Circle, 
  Clock, 
  AlertCircle, 
  X, 
  PieChart, 
  Users,
  Layout,
  List,
  MoreHorizontal,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { Project, KanbanTask } from '../types';

const MOCK_PROJECTS: Project[] = [
  {
    id: 1,
    name: "TechGlobal Rebranding",
    client: "TechGlobal Inc.",
    type: "Client",
    status: "In Progress",
    priority: "High",
    progress: 65,
    budget: { total: 45000, spent: 29250, currency: "$" },
    startDate: "2024-01-15",
    dueDate: "2024-03-31",
    team: ["JD", "AS", "MK"],
    description: "Complete overhaul of corporate identity, website, and marketing collaterals. Focus on modernizing the brand voice to appeal to enterprise clients while retaining legacy trust.",
    milestones: [
      { id: 1, name: "Discovery Phase", date: "2024-01-30", completed: true },
      { id: 2, name: "Brand Guidelines", date: "2024-02-15", completed: true },
      { id: 3, name: "Website Mockups", date: "2024-03-01", completed: false },
      { id: 4, name: "Final Launch", date: "2024-03-31", completed: false },
    ]
  },
  {
    id: 2,
    name: "Internal HR Portal",
    client: "Internal",
    type: "Internal",
    status: "On Hold",
    priority: "Medium",
    progress: 30,
    budget: { total: 15000, spent: 4000, currency: "$" },
    startDate: "2024-02-01",
    dueDate: "2024-05-01",
    team: ["JD", "RK"],
    description: "Development of employee self-service portal for leave management and benefits. Integration with legacy payroll systems required.",
    milestones: [
      { id: 1, name: "Requirements Gathering", date: "2024-02-10", completed: true },
      { id: 2, name: "Design System", date: "2024-02-28", completed: false },
      { id: 3, name: "Beta Testing", date: "2024-04-15", completed: false },
    ]
  }
];

const MOCK_TASKS: KanbanTask[] = [
    { id: 101, title: 'Review Q3 Financials', status: 'Todo', priority: 'High', tag: 'Finance', assignee: 'AE' },
    { id: 102, title: 'Update HR Policy', status: 'In Progress', priority: 'Medium', tag: 'Internal HR Portal', assignee: 'JD' },
    { id: 103, title: 'Client Meeting: TechGlobal', status: 'Done', priority: 'High', tag: 'TechGlobal Rebranding', assignee: 'AE' }
];

const Projects: React.FC = () => {
  const [viewMode, setViewMode] = useState<'list' | 'board'>('board');
  const [projects, setProjects] = useState<Project[]>(MOCK_PROJECTS);
  const [tasks, setTasks] = useState<KanbanTask[]>([]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    // Load tasks from LocalStorage (populating from Daily Brief) and merge with mock
    const savedTasks = JSON.parse(localStorage.getItem('synergy_tasks') || '[]');
    // De-duplicate mock tasks if already saved? For simplicity just append unique IDs or rely on Mock if empty
    // Merging logic: Use saved tasks primarily, or just concat if empty
    if (savedTasks.length > 0) {
        setTasks([...MOCK_TASKS.filter(t => !savedTasks.find((st: KanbanTask) => st.id === t.id)), ...savedTasks]);
    } else {
        setTasks(MOCK_TASKS);
    }
  }, []);

  const getStatusColor = (status: Project['status']) => {
    switch (status) {
      case 'Completed': return 'bg-green-100 text-green-700 border-green-200';
      case 'In Progress': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'On Hold': return 'bg-amber-100 text-amber-700 border-amber-200';
      default: return 'bg-slate-100 text-slate-600 border-slate-200';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'text-red-600 bg-red-50 border-red-100';
      case 'Medium': return 'text-amber-600 bg-amber-50 border-amber-100';
      case 'Low': return 'text-slate-600 bg-slate-50 border-slate-100';
      default: return 'text-slate-600 bg-slate-50';
    }
  };

  const handleTagClick = (e: React.MouseEvent, tagName: string) => {
    e.stopPropagation();
    const project = projects.find(p => p.name === tagName || p.client === tagName);
    if (project) {
        setSelectedProject(project);
    }
  };

  const KanbanColumn = ({ title, status, count, color }: { title: string, status: string, count: number, color: string }) => (
    <div className="flex-shrink-0 w-80 flex flex-col h-full bg-slate-100/50 rounded-xl border border-slate-200/60">
        <div className={`p-4 border-b border-slate-200/60 flex justify-between items-center rounded-t-xl ${color} bg-opacity-30`}>
            <h3 className="font-bold text-slate-800 text-sm">{title}</h3>
            <span className="bg-white px-2 py-0.5 rounded text-xs font-bold text-slate-600 shadow-sm">{count}</span>
        </div>
        <div className="flex-1 p-3 overflow-y-auto space-y-3 custom-scrollbar">
            {tasks.filter(t => t.status === status).map(task => (
                <div key={task.id} className="bg-white p-4 rounded-lg shadow-sm border border-slate-200 hover:shadow-md hover:border-indigo-300 transition-all cursor-pointer group">
                    <div className="flex justify-between items-start mb-2">
                        <span className={`text-[10px] px-2 py-0.5 rounded border font-bold uppercase ${getPriorityColor(task.priority)}`}>
                            {task.priority}
                        </span>
                        <button className="text-slate-300 group-hover:text-slate-500"><MoreHorizontal className="w-4 h-4" /></button>
                    </div>
                    <p className="text-sm font-semibold text-slate-800 mb-3">{task.title}</p>
                    <div className="flex justify-between items-center">
                        <span 
                            onClick={(e) => task.tag && handleTagClick(e, task.tag)}
                            className={`text-[10px] px-2 py-1 rounded border border-slate-100 transition-colors ${task.tag && projects.some(p => p.name === task.tag) ? 'bg-indigo-50 text-indigo-600 cursor-pointer hover:bg-indigo-100 hover:border-indigo-200' : 'bg-slate-50 text-slate-500'}`}
                            title={task.tag && projects.some(p => p.name === task.tag) ? "View Project Details" : ""}
                        >
                            {task.tag || 'General'}
                        </span>
                        <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-[10px] font-bold">
                            {task.assignee}
                        </div>
                    </div>
                </div>
            ))}
        </div>
        <div className="p-3">
             <button className="w-full py-2 text-xs font-bold text-slate-500 hover:bg-slate-200/50 rounded-lg border border-transparent hover:border-slate-300 border-dashed flex items-center justify-center transition-all">
                <Plus className="w-3 h-3 mr-1" /> Add Task
             </button>
        </div>
    </div>
  );

  return (
    <div className="flex h-full relative overflow-hidden bg-slate-50">
      {/* Main List Area */}
      <div className="flex-1 p-8 overflow-hidden flex flex-col">
        
        {/* Header Actions */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4 flex-shrink-0">
            <div className="flex items-center gap-4">
                <div className="flex bg-white p-1 rounded-lg border border-slate-200 shadow-sm">
                    <button 
                        onClick={() => setViewMode('board')}
                        className={`p-2 rounded-md transition-all ${viewMode === 'board' ? 'bg-slate-100 text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                        <Layout className="w-4 h-4" />
                    </button>
                    <button 
                        onClick={() => setViewMode('list')}
                        className={`p-2 rounded-md transition-all ${viewMode === 'list' ? 'bg-slate-100 text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                        <List className="w-4 h-4" />
                    </button>
                </div>
                <div className="relative w-full md:w-auto">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <input type="text" placeholder="Search..." className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full md:w-64" />
                </div>
            </div>
            
            <button className="flex items-center justify-center px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm">
                <Plus className="w-4 h-4 mr-2" /> Create New
            </button>
        </div>

        {/* VIEW: BOARD (KANBAN) */}
        {viewMode === 'board' && (
            <div className="flex-1 overflow-x-auto overflow-y-hidden">
                <div className="flex gap-6 h-full pb-4 min-w-max">
                    <KanbanColumn 
                        title="Backlog / Inbox" 
                        status="Todo" 
                        count={tasks.filter(t => t.status === 'Todo').length} 
                        color="bg-slate-200"
                    />
                    <KanbanColumn 
                        title="In Progress" 
                        status="In Progress" 
                        count={tasks.filter(t => t.status === 'In Progress').length} 
                        color="bg-blue-100"
                    />
                    <KanbanColumn 
                        title="Review" 
                        status="Review" 
                        count={tasks.filter(t => t.status === 'Review').length} 
                        color="bg-purple-100"
                    />
                    <KanbanColumn 
                        title="Completed" 
                        status="Done" 
                        count={tasks.filter(t => t.status === 'Done').length} 
                        color="bg-green-100"
                    />
                </div>
            </div>
        )}

        {/* VIEW: LIST (PROJECTS) */}
        {viewMode === 'list' && (
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex-1 overflow-y-auto">
            <div className="grid grid-cols-12 gap-4 p-4 border-b border-slate-200 bg-slate-50/50 text-xs font-semibold text-slate-500 uppercase tracking-wider sticky top-0">
                <div className="col-span-4 pl-2">Proyecto / Cliente</div>
                <div className="col-span-2 text-center">Estado</div>
                <div className="col-span-3">Progreso & Presupuesto</div>
                <div className="col-span-2 text-right">Deadline</div>
                <div className="col-span-1 text-center">Equipo</div>
            </div>

            <div className="divide-y divide-slate-100">
                {projects.map((project) => (
                <div 
                    key={project.id} 
                    onClick={() => setSelectedProject(project)}
                    className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-slate-50 cursor-pointer transition-colors group"
                >
                    {/* Name & Client */}
                    <div className="col-span-4 pl-2">
                    <h4 className="font-bold text-slate-900 text-sm group-hover:text-indigo-600 transition-colors">{project.name}</h4>
                    <p className="text-xs text-slate-500">{project.client} • <span className={`${getPriorityColor(project.priority)} px-1.5 py-0.5 rounded text-[10px] font-bold uppercase border-0`}>{project.priority}</span></p>
                    </div>

                    {/* Status */}
                    <div className="col-span-2 flex justify-center">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusColor(project.status)}`}>
                        {project.status}
                    </span>
                    </div>

                    {/* Progress & Budget */}
                    <div className="col-span-3">
                    <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-600">{project.progress}% Complete</span>
                        <span className="text-slate-400 font-medium">${project.budget.spent.toLocaleString()} / ${project.budget.total.toLocaleString()}</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                        <div 
                        className="bg-indigo-500 h-2 rounded-full transition-all duration-500" 
                        style={{ width: `${project.progress}%` }}
                        ></div>
                    </div>
                    </div>

                    {/* Deadline */}
                    <div className="col-span-2 text-right">
                    <p className="text-sm font-medium text-slate-700">{new Date(project.dueDate).toLocaleDateString()}</p>
                    <p className="text-xs text-slate-400 flex items-center justify-end gap-1">
                        <Clock className="w-3 h-3" /> 
                        {Math.ceil((new Date(project.dueDate).getTime() - new Date().getTime()) / (1000 * 3600 * 24))} días
                    </p>
                    </div>

                    {/* Team */}
                    <div className="col-span-1 flex justify-center -space-x-2">
                    {project.team.map((member, i) => (
                        <div key={i} className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center text-[10px] font-bold text-slate-600" title={member}>
                        {member}
                        </div>
                    ))}
                    </div>
                </div>
                ))}
            </div>
            </div>
        )}
      </div>

      {/* Project Detail Slide-over */}
      {selectedProject && (
        <div className="w-[480px] bg-white border-l border-slate-200 h-full shadow-2xl flex flex-col absolute right-0 top-0 z-20 animate-fade-in">
          {/* Header */}
          <div className="p-6 border-b border-slate-200 flex justify-between items-start bg-slate-50/50">
            <div>
              <div className="flex items-center gap-2 mb-2">
                 <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${getStatusColor(selectedProject.status)}`}>
                    {selectedProject.status}
                  </span>
                  <span className="text-xs text-slate-400 flex items-center"><ChevronRight className="w-3 h-3 mx-1" /> {selectedProject.type}</span>
              </div>
              <h2 className="text-xl font-bold text-slate-900 leading-tight">{selectedProject.name}</h2>
              <p className="text-sm text-slate-500 font-medium mt-1">{selectedProject.client}</p>
            </div>
            <button onClick={() => setSelectedProject(null)} className="text-slate-400 hover:text-slate-600 p-2 hover:bg-slate-200 rounded-lg transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-8">
            {/* Description */}
            <div>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                About the Project
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100">
                {selectedProject.description}
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-white border border-slate-200 rounded-xl shadow-sm hover:border-indigo-100 transition-colors">
                    <div className="flex items-center gap-2 mb-2 text-slate-500">
                        <PieChart className="w-4 h-4 text-indigo-500" />
                        <span className="text-xs font-bold uppercase">Budget</span>
                    </div>
                    <p className="text-2xl font-bold text-slate-900">
                        {Math.round((selectedProject.budget.spent / selectedProject.budget.total) * 100)}%
                    </p>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full mt-2">
                        <div className="bg-indigo-500 h-1.5 rounded-full" style={{ width: `${(selectedProject.budget.spent / selectedProject.budget.total) * 100}%` }}></div>
                    </div>
                    <p className="text-xs text-slate-400 mt-2">${selectedProject.budget.spent.toLocaleString()} / ${selectedProject.budget.total.toLocaleString()}</p>
                </div>
                <div className="p-4 bg-white border border-slate-200 rounded-xl shadow-sm hover:border-indigo-100 transition-colors">
                    <div className="flex items-center gap-2 mb-2 text-slate-500">
                        <Users className="w-4 h-4 text-blue-500" />
                        <span className="text-xs font-bold uppercase">Team</span>
                    </div>
                    <div className="flex -space-x-2 mt-2 mb-2">
                        {selectedProject.team.map((m, i) => (
                             <div key={i} className="w-8 h-8 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-xs font-bold text-slate-600 shadow-sm" title={m}>
                                {m}
                             </div>
                        ))}
                        <button className="w-8 h-8 rounded-full bg-slate-50 border-2 border-white flex items-center justify-center text-xs text-slate-400 shadow-sm hover:bg-slate-100">
                            <Plus className="w-3 h-3" />
                        </button>
                    </div>
                    <p className="text-xs text-slate-400">{selectedProject.team.length} Members Assigned</p>
                </div>
            </div>

            {/* Milestones */}
            <div>
              <div className="flex justify-between items-center mb-4">
                 <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Milestone Timeline</h3>
                 <span className="text-xs text-indigo-600 font-bold bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-100">
                    {selectedProject.milestones.filter(m => m.completed).length}/{selectedProject.milestones.length} Completed
                 </span>
              </div>
              
              <div className="space-y-0 relative pl-2">
                 {/* Timeline Line */}
                 <div className="absolute left-[19px] top-2 bottom-4 w-0.5 bg-slate-200 z-0"></div>

                 {selectedProject.milestones.map((milestone, idx) => (
                     <div key={milestone.id} className="flex items-start gap-4 relative z-10 pb-6 last:pb-0">
                        <div className={`mt-0.5 w-10 h-10 rounded-full flex items-center justify-center border-4 border-white shadow-sm transition-colors ${milestone.completed ? 'bg-green-100 text-green-600' : 'bg-slate-100 text-slate-400'}`}>
                            {milestone.completed ? <CheckCircle className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
                        </div>
                        <div className="flex-1">
                            <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm hover:border-indigo-300 hover:shadow-md transition-all cursor-default">
                                <div className="flex justify-between items-start">
                                    <span className={`text-sm font-bold ${milestone.completed ? 'text-slate-800' : 'text-slate-700'}`}>
                                        {milestone.name}
                                    </span>
                                    {new Date(milestone.date) < new Date() && !milestone.completed && (
                                        <AlertCircle className="w-4 h-4 text-red-500" title="Overdue" />
                                    )}
                                </div>
                                <p className="text-xs text-slate-500 mt-1 flex items-center gap-1 font-medium">
                                    <Calendar className="w-3 h-3" /> {new Date(milestone.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                                </p>
                            </div>
                        </div>
                     </div>
                 ))}
              </div>
            </div>

            {/* Footer Actions */}
            <div className="pt-6 border-t border-slate-100 flex gap-3 sticky bottom-0 bg-white pb-2">
                <button className="flex-1 px-4 py-3 bg-white border border-slate-300 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors shadow-sm">
                    Edit Project
                </button>
                <button className="flex-1 px-4 py-3 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200 flex items-center justify-center">
                    Project Drive <ExternalLink className="w-4 h-4 ml-2" />
                </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;