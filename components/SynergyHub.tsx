import React, { useState } from 'react';
import { Bot, Send, Sparkles, Database, Layers } from 'lucide-react';

const SynergyHub: React.FC = () => {
  const [messages, setMessages] = useState([
      { id: 1, sender: 'ai', text: 'Welcome to Synergy Core. I am monitoring all 6 pillars of the enterprise. What strategic insight do you require today?' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
      if (!input.trim()) return;
      const userMsg = { id: Date.now(), sender: 'user', text: input };
      setMessages(prev => [...prev, userMsg]);
      setInput('');
      
      // Simulate AI thinking
      setTimeout(() => {
          setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'ai', text: "Analyzing cross-module data... Based on current trends in the Expansion module and Cash Flow forecasts in Business Management, opening the London franchise next month carries a 12% higher risk than projected due to recent regulatory changes detected by the Governance scanner." }]);
      }, 1500);
  };

  return (
    <div className="h-full flex flex-col p-8 animate-fade-in bg-[#0f172a] text-white">
        <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center p-4 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full shadow-[0_0_30px_rgba(99,102,241,0.6)] mb-4 animate-float">
                <Sparkles className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold tracking-tight mb-2">Synergy Hub</h1>
            <p className="text-slate-400">The Sentient Enterprise Central Nervous System</p>
        </div>

        <div className="flex-1 max-w-4xl mx-auto w-full bg-white/5 border border-white/10 rounded-2xl backdrop-blur-xl flex flex-col overflow-hidden shadow-2xl">
            {/* Chat Area */}
            <div className="flex-1 p-6 overflow-y-auto space-y-6 scrollbar-thin scrollbar-thumb-white/10">
                {messages.map(msg => (
                    <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[80%] p-4 rounded-2xl ${msg.sender === 'user' ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-slate-800/80 border border-white/10 text-slate-200 rounded-tl-none'}`}>
                            {msg.sender === 'ai' && <div className="text-xs text-indigo-400 font-bold mb-1 flex items-center"><Bot size={12} className="mr-1"/> CORE AI</div>}
                            <p className="leading-relaxed">{msg.text}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-white/10 bg-black/20">
                <div className="flex gap-4">
                    <input 
                        type="text" 
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && handleSend()}
                        placeholder="Ask about cross-departmental impact, strategic risks, or predictive scenarios..."
                        className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                    />
                    <button 
                        onClick={handleSend}
                        className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-[0_0_15px_rgba(99,102,241,0.4)] flex items-center"
                    >
                        <Send size={18} />
                    </button>
                </div>
                <div className="flex gap-4 mt-3 justify-center">
                    <span className="text-[10px] text-slate-500 flex items-center gap-1"><Database size={10} /> Connected to 6/6 Modules</span>
                    <span className="text-[10px] text-slate-500 flex items-center gap-1"><Layers size={10} /> Logic Layer Active</span>
                </div>
            </div>
        </div>
    </div>
  );
};

export default SynergyHub;