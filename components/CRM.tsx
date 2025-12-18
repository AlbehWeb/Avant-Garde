import React, { useState } from 'react';
import { MoreHorizontal, Phone, Mail, Plus, Search, Filter, X, Bot, Sparkles, Calendar, ArrowRight } from 'lucide-react';
import { Deal } from '../types';
import { generateSalesQuestions } from '../services/geminiService';

const initialDeals: Deal[] = [
  { id: 1, company: 'Acme Corp', value: '$12,000', probability: '60%', stage: 'Qualified', contact: 'John Doe', role: 'CTO', email: 'john@acme.com', industry: 'Manufacturing', lastContact: '2 days ago' },
  { id: 2, company: 'Stark Ind', value: '$45,000', probability: '40%', stage: 'Qualified', contact: 'Pepper Potts', role: 'CEO', email: 'pepper@stark.com', industry: 'Defense/Tech', lastContact: '1 week ago' },
  { id: 3, company: 'Wayne Ent', value: '$85,000', probability: '75%', stage: 'Proposal', contact: 'Bruce Wayne', role: 'Chairman', email: 'bruce@wayne.com', industry: 'Conglomerate', lastContact: 'Yesterday' },
  { id: 4, company: 'Cyberdyne', value: '$120,000', probability: '90%', stage: 'Negotiation', contact: 'Miles Dyson', role: 'Director', email: 'miles@cyberdyne.net', industry: 'Robotics', lastContact: 'Today' },
  { id: 5, company: 'Massive Dynamic', value: '$32,000', probability: '85%', stage: 'Negotiation', contact: 'Nina Sharp', role: 'COO', email: 'nina@massive.com', industry: 'Biotech', lastContact: '3 days ago' }
];

const CRM: React.FC = () => {
  const [deals, setDeals] = useState<Deal[]>(initialDeals);
  const [selectedDeal, setSelectedDeal] = useState<Deal | null>(null);
  const [aiQuestions, setAiQuestions] = useState<string[]>([]);
  const [loadingAi, setLoadingAi] = useState(false);

  const pipeline = [
    { stage: 'Qualified', items: deals.filter(d => d.stage === 'Qualified') },
    { stage: 'Proposal', items: deals.filter(d => d.stage === 'Proposal') },
    { stage: 'Negotiation', items: deals.filter(d => d.stage === 'Negotiation') }
  ];

  const handleDealClick = (deal: Deal) => {
    setSelectedDeal(deal);
    setAiQuestions([]); // Reset questions when opening new deal
  };

  const handleGenerateQuestions = async () => {
    if (!selectedDeal) return;
    setLoadingAi(true);
    try {
      const questions = await generateSalesQuestions(selectedDeal);
      setAiQuestions(questions);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingAi(false);
    }
  };

  return (
    <div className="flex h-full relative overflow-hidden">
      <div className="flex-1 p-8 overflow-auto animate-fade-in">
        {/* Header Actions */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div className="relative w-full md:w-auto">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input type="text" placeholder="Search pipeline..." className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full md:w-64" />
            </div>
            <div className="flex space-x-3 w-full md:w-auto">
                <button className="flex-1 md:flex-none flex items-center justify-center px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
                    <Filter className="w-4 h-4 mr-2" /> Filter
                </button>
                <button className="flex-1 md:flex-none flex items-center justify-center px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm">
                    <Plus className="w-4 h-4 mr-2" /> Add Deal
                </button>
            </div>
        </div>

        {/* Pipeline View */}
        <h3 className="text-lg font-bold text-slate-900 mb-4">Pipeline Overview</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {pipeline.map((col) => (
            <div key={col.stage} className="bg-slate-100/50 p-4 rounded-xl border border-slate-200 h-fit min-h-[500px]">
              <div className="flex justify-between items-center mb-4">
                  <h4 className="font-semibold text-slate-700 text-sm uppercase tracking-wide">{col.stage}</h4>
                  <span className="bg-slate-200 text-slate-600 text-xs px-2 py-1 rounded-full font-bold">{col.items.length}</span>
              </div>
              <div className="space-y-3">
                  {col.items.map((item) => (
                      <div 
                        key={item.id} 
                        onClick={() => handleDealClick(item)}
                        className={`bg-white p-4 rounded-lg shadow-sm border transition-all cursor-pointer group relative ${selectedDeal?.id === item.id ? 'ring-2 ring-indigo-600 border-indigo-600' : 'border-slate-200 hover:shadow-md hover:border-indigo-300'}`}
                      >
                          <div className="flex justify-between items-start mb-2">
                              <span className="font-bold text-slate-800 group-hover:text-indigo-700 transition-colors">{item.company}</span>
                              <button className="text-slate-400 hover:text-indigo-600"><MoreHorizontal className="w-4 h-4" /></button>
                          </div>
                          <p className="text-xs text-slate-500 mb-3">{item.contact}</p>
                          <div className="flex justify-between items-end">
                              <div>
                                  <p className="text-xs text-slate-400">Value</p>
                                  <p className="font-bold text-indigo-600">{item.value}</p>
                              </div>
                              <span className={`text-xs font-medium px-2 py-1 rounded ${parseInt(item.probability) > 50 ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>{item.probability}</span>
                          </div>
                      </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detail Slide-over */}
      {selectedDeal && (
        <div className="w-96 bg-white border-l border-slate-200 h-full shadow-xl flex flex-col absolute right-0 top-0 z-20 animate-fade-in">
          <div className="p-6 border-b border-slate-200 flex justify-between items-start">
            <div>
              <h2 className="text-xl font-bold text-slate-900">{selectedDeal.company}</h2>
              <p className="text-sm text-slate-500">{selectedDeal.industry}</p>
            </div>
            <button onClick={() => setSelectedDeal(null)} className="text-slate-400 hover:text-slate-600">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-8">
            {/* Status Card */}
            <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold uppercase text-slate-400">Pipeline Stage</span>
                <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded border border-indigo-100">{selectedDeal.stage}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold text-slate-900">{selectedDeal.value}</span>
                <span className="text-sm font-medium text-green-600">{selectedDeal.probability} prob.</span>
              </div>
            </div>

            {/* AI Sales Coach */}
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-indigo-700">
                <Sparkles className="w-4 h-4" />
                <h3 className="font-bold text-sm uppercase tracking-wide">AI Sales Coach</h3>
              </div>
              
              <div className="bg-indigo-50/50 border border-indigo-100 rounded-xl p-4">
                <p className="text-xs text-indigo-900/70 mb-4 leading-relaxed">
                  ¿Necesitas ayuda para avanzar con {selectedDeal.company}? Genera preguntas estratégicas de cualificación basadas en BANT.
                </p>
                
                {aiQuestions.length === 0 ? (
                  <button 
                    onClick={handleGenerateQuestions}
                    disabled={loadingAi}
                    className="w-full py-2 bg-white border border-indigo-200 text-indigo-600 rounded-lg text-xs font-bold hover:bg-indigo-50 transition-colors shadow-sm flex items-center justify-center"
                  >
                    {loadingAi ? (
                      <>
                        <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-indigo-600 mr-2"></div>
                        Analizando Deal...
                      </>
                    ) : (
                      <>
                        <Bot className="w-3 h-3 mr-2" />
                        Generar Preguntas
                      </>
                    )}
                  </button>
                ) : (
                  <div className="space-y-3 animate-fade-in">
                    {aiQuestions.map((q, i) => (
                      <div key={i} className="flex items-start gap-2 text-sm text-indigo-900 bg-white p-2 rounded border border-indigo-100">
                        <span className="text-indigo-400 font-bold text-xs mt-0.5">{i+1}.</span>
                        <span>{q}</span>
                      </div>
                    ))}
                    <button 
                      onClick={handleGenerateQuestions}
                      className="w-full text-center text-xs text-indigo-400 hover:text-indigo-600 mt-2"
                    >
                      Regenerar preguntas
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="font-bold text-slate-900 text-sm mb-3">Contacto Principal</h3>
              <div className="flex items-center mb-4">
                <div className="h-10 w-10 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-500 mr-3">
                  {selectedDeal.contact.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="font-medium text-slate-900">{selectedDeal.contact}</p>
                  <p className="text-xs text-slate-500">{selectedDeal.role}</p>
                </div>
              </div>
              <div className="space-y-2">
                <button className="w-full flex items-center px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-lg border border-transparent hover:border-slate-200 transition-colors">
                  <Mail className="w-4 h-4 mr-3 text-slate-400" />
                  {selectedDeal.email}
                </button>
                <button className="w-full flex items-center px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-lg border border-transparent hover:border-slate-200 transition-colors">
                  <Calendar className="w-4 h-4 mr-3 text-slate-400" />
                  Last contact: {selectedDeal.lastContact}
                </button>
              </div>
            </div>

            <button className="w-full bg-indigo-600 text-white py-3 rounded-lg font-bold text-sm hover:bg-indigo-700 transition-colors flex items-center justify-center">
              Abrir Expediente Completo <ArrowRight className="w-4 h-4 ml-2" />
            </button>

          </div>
        </div>
      )}
    </div>
  );
};

export default CRM;