import React from 'react';
import { Cpu, Box, Share2, Lock, FileCode, Activity } from 'lucide-react';

const DigitalPlatforms: React.FC = () => {
  return (
    <div className="p-8 overflow-auto h-full animate-fade-in bg-[#0f172a] text-white">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white tracking-tight flex items-center gap-3">
            <Cpu className="text-purple-500" /> Digital Platforms & Web3
        </h1>
        <p className="text-slate-400 mt-1">Blockchain infrastructure, Smart Contracts, and NFT Asset Management.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Node Status */}
          <div className="glass-panel p-6 rounded-2xl bg-white/5 border border-purple-500/30 relative overflow-hidden group">
              <div className="absolute -right-10 -top-10 w-32 h-32 bg-purple-500/20 blur-3xl rounded-full"></div>
              <h3 className="font-bold text-purple-300 mb-4 flex items-center"><Activity className="w-4 h-4 mr-2" /> Node Status</h3>
              
              <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10">
                      <div className="flex items-center gap-3">
                          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                          <span className="font-mono text-sm">Mainnet (ETH)</span>
                      </div>
                      <span className="text-xs text-slate-400">Block: 1849201</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10">
                      <div className="flex items-center gap-3">
                          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                          <span className="font-mono text-sm">Polygon POS</span>
                      </div>
                      <span className="text-xs text-slate-400">Block: 49201</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10">
                      <div className="flex items-center gap-3">
                          <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                          <span className="font-mono text-sm">Private Chain</span>
                      </div>
                      <span className="text-xs text-amber-400">Syncing...</span>
                  </div>
              </div>
          </div>

          {/* Smart Contract Audit */}
          <div className="lg:col-span-2 glass-panel p-6 rounded-2xl bg-white/5 border border-white/10">
              <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold text-white flex items-center"><FileCode className="w-4 h-4 mr-2 text-blue-400" /> Smart Contracts</h3>
                  <button className="text-xs px-3 py-1 bg-blue-600 rounded-full font-bold">Deploy New</button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-slate-900/50 rounded-xl border border-slate-700 hover:border-blue-500 transition-colors">
                      <div className="flex justify-between mb-2">
                          <span className="font-bold text-slate-200">Loyalty Token (AGT)</span>
                          <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded">Verified</span>
                      </div>
                      <p className="text-xs text-slate-500 font-mono mb-3">0x71C...9A21</p>
                      <div className="flex justify-between text-xs text-slate-400">
                          <span>Holders: 12.5k</span>
                          <span>Tx/24h: 402</span>
                      </div>
                  </div>
                  <div className="p-4 bg-slate-900/50 rounded-xl border border-slate-700 hover:border-blue-500 transition-colors">
                      <div className="flex justify-between mb-2">
                          <span className="font-bold text-slate-200">Supply Chain Log</span>
                          <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded">Active</span>
                      </div>
                      <p className="text-xs text-slate-500 font-mono mb-3">0xB2A...881F</p>
                      <div className="flex justify-between text-xs text-slate-400">
                          <span>Entries: 892</span>
                          <span>Gas: Low</span>
                      </div>
                  </div>
              </div>
          </div>
      </div>

      {/* NFT Assets */}
      <h3 className="text-xl font-bold text-white mb-4 flex items-center"><Box className="w-5 h-5 mr-2 text-pink-500" /> Digital Assets (NFTs)</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map(i => (
              <div key={i} className="bg-white/5 rounded-xl p-3 border border-white/10 hover:bg-white/10 transition-all group cursor-pointer">
                  <div className="aspect-square bg-gradient-to-br from-indigo-900 to-purple-900 rounded-lg mb-3 flex items-center justify-center relative overflow-hidden">
                      <div className="absolute inset-0 opacity-30 group-hover:opacity-50 transition-opacity bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                      <Box className="text-white/50 group-hover:text-white group-hover:scale-110 transition-transform duration-500" size={48} />
                  </div>
                  <h4 className="font-bold text-sm text-slate-200">Synergy Key #{i}04</h4>
                  <p className="text-xs text-slate-500">Access Level: High</p>
              </div>
          ))}
      </div>
    </div>
  );
};

export default DigitalPlatforms;