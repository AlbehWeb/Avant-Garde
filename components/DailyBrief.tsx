import React, { useState } from 'react';
import { Bot, CheckCircle, ArrowRight, Save, Database, Layout } from 'lucide-react';
import { analyzeBriefText } from '../services/geminiService';
import { BriefAnalysisResult, KanbanTask, Tab } from '../types';

interface DailyBriefProps {
  onNavigate?: (tab: Tab) => void;
}

const DailyBrief: React.FC<DailyBriefProps> = ({ onNavigate }) => {
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<BriefAnalysisResult | null>(null);

  const handleProcess = async () => {
    if (!inputText.trim()) return;

    setLoading(true);
    setResult(null);

    try {
      const analysis = await analyzeBriefText(inputText);
      setResult(analysis);
    } catch (error) {
      console.error(error);
      alert('Error processing with AI. Please check your API key and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoClick = () => {
    setInputText("Tuve una reunión con TechGlobal hoy. Quieren lanzar el proyecto 'Rebranding 2024' con un presupuesto de $45k para Q1. Mi contacto principal es Lucía Méndez, su CMO. Quedamos en que les enviaría la propuesta comercial este Viernes y agendaríamos el kickoff interno para el próximo Lunes.");
  };

  const handleConfirmAndSave = () => {
    if (!result || !result.tasks) return;

    // 1. Create new Kanban Tasks from analysis
    const newTasks: KanbanTask[] = result.tasks.map((t, index) => ({
      id: Date.now() + index,
      title: t.title,
      status: 'Todo',
      priority: 'High',
      tag: result.project?.name || 'General',
      dueDate: t.dueDay,
      assignee: 'AE' // Default to Alex Executive
    }));

    // 2. Save to LocalStorage (Simulating Backend)
    const existingTasks = JSON.parse(localStorage.getItem('synergy_tasks') || '[]');
    const updatedTasks = [...existingTasks, ...newTasks];
    localStorage.setItem('synergy_tasks', JSON.stringify(updatedTasks));

    // 3. Optional: Logic to save Project/Contact would go here

    // 4. Redirect to Kanban Board
    if (onNavigate) {
      onNavigate(Tab.PROJECTS);
    }
  };

  return (
    <div className="p-8 overflow-auto h-full animate-fade-in">
      <div className="max-w-6xl mx-auto h-full flex flex-col">
        <div className="mb-6 flex justify-between items-end">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Daily Brief Automation</h2>
            <p className="text-slate-500">The primary ingestion point for SynergyOS. Convert unstructured text into Action Items.</p>
          </div>
          <div className="hidden md:flex items-center text-xs text-slate-400">
             <span className="flex items-center"><Database className="w-3 h-3 mr-1" /> Data Ingestion</span>
             <ArrowRight className="w-3 h-3 mx-2" />
             <span className="flex items-center"><Layout className="w-3 h-3 mr-1" /> Kanban Board</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 flex-1">
          {/* INPUT */}
          <div className="flex flex-col space-y-4">
            <div className="flex-1 bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col min-h-[400px]">
              <label className="block text-sm font-medium text-slate-700 mb-3">¿Qué pasó hoy?</label>
              <textarea 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="flex-1 w-full p-4 border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-600 outline-none resize-none text-slate-700 text-sm transition-all" 
                placeholder="Ej: Tuve una reunión con TechGlobal. Quieren un proyecto de $45k para Q1..."
              />
              
              <div className="mt-4 flex justify-between items-center pt-4 border-t border-slate-100">
                <span className="text-xs text-slate-400">Audio / Texto / Email</span>
                <button 
                  onClick={handleProcess}
                  disabled={loading || !inputText.trim()}
                  className={`bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition flex items-center font-medium shadow-sm ${loading ? 'opacity-70 cursor-wait' : ''}`}
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Analizando...
                    </>
                  ) : (
                    <>
                      <Bot className="w-4 h-4 mr-2" /> 
                      Procesar con IA
                    </>
                  )}
                </button>
              </div>
            </div>
            <div 
              onClick={handleDemoClick}
              className="bg-blue-50 text-blue-800 text-xs p-3 rounded-lg border border-blue-100 cursor-pointer hover:bg-blue-100 transition-colors"
            >
              <strong>Demo:</strong> Haz clic aquí para cargar un ejemplo de texto.
            </div>
          </div>

          {/* OUTPUT */}
          <div className="h-full min-h-[400px] flex flex-col">
            {!loading && !result && (
              <div className="flex-1 bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center text-slate-400 p-8">
                <Bot className="w-12 h-12 mb-4 opacity-30" />
                <h3 className="text-lg font-medium">Esperando datos</h3>
                <p className="text-sm mt-2">El análisis de inteligencia aparecerá aquí.</p>
              </div>
            )}

            {loading && (
              <div className="flex-1 bg-white border border-slate-200 rounded-xl flex flex-col items-center justify-center p-8 h-full">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600 mb-4"></div>
                <p className="text-sm text-slate-500 font-medium">La IA está extrayendo entidades y tareas...</p>
              </div>
            )}

            {result && !loading && (
              <div className="flex-1 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex flex-col animate-fade-in h-full">
                <div className="bg-green-50 px-6 py-3 border-b border-green-100 flex justify-between items-center">
                  <span className="text-green-700 font-bold text-sm flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2" /> 
                    Análisis Completado
                  </span>
                  <span className="text-xs bg-white text-green-700 px-2 py-1 rounded border border-green-200 font-bold">94% Confianza</span>
                </div>
                
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                  {/* Project */}
                  {result.project && (
                    <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-100">
                      <div className="flex justify-between items-start mb-1">
                        <p className="font-bold text-indigo-900 text-sm">Proyecto Detectado: {result.project.name}</p>
                        <span className="bg-indigo-200 text-indigo-800 text-xs px-2 py-0.5 rounded font-bold">{result.project.budget}</span>
                      </div>
                      <p className="text-xs text-indigo-700/80">{result.project.description}</p>
                    </div>
                  )}

                  {/* CRM */}
                  {result.contact && (
                    <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm flex items-center">
                      <div className="h-8 w-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-bold text-xs shrink-0">
                        {result.contact.initials}
                      </div>
                      <div className="ml-3">
                        <p className="font-bold text-slate-900 text-sm">{result.contact.company}</p>
                        <p className="text-xs text-slate-500">{result.contact.name} • {result.contact.role}</p>
                      </div>
                    </div>
                  )}

                  {/* Tasks */}
                  {result.tasks && result.tasks.length > 0 && (
                    <div>
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Tareas para el Tablero</h4>
                      <div className="space-y-2">
                        {result.tasks.map((task, idx) => (
                          <div key={idx} className="flex items-center p-2 hover:bg-slate-50 rounded border border-transparent hover:border-slate-100">
                            <div className="w-2 h-2 rounded-full bg-indigo-500 mr-3"></div>
                            <span className="text-sm text-slate-700 font-medium">{task.title}</span>
                            <span className="ml-auto text-xs bg-slate-100 px-2 py-1 rounded text-slate-500">Due: {task.dueDay}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="p-4 border-t border-slate-100 bg-slate-50">
                  <button 
                    onClick={handleConfirmAndSave}
                    className="w-full bg-slate-900 text-white py-3 rounded-lg font-bold hover:bg-slate-800 transition flex justify-center items-center text-sm shadow-lg shadow-slate-900/10"
                  >
                    <Save className="w-4 h-4 mr-2" />
                    Confirmar y Enviar al Tablero
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DailyBrief;