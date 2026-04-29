import React from 'react';
import { Compass, LayoutGrid, Server, MessageSquare, Settings } from 'lucide-react';

const Header = ({ view, setView, setActiveNode, dataLocation }) => {
  return (
    <header className="fixed top-0 left-0 right-0 h-20 px-8 z-[100] flex justify-between items-center backdrop-blur-xl bg-[#FAF7F2]/70 border-b border-stone-200/40 shadow-sm">
      <div className="flex items-center space-x-10">
        <button onClick={() => {setView('orbit'); setActiveNode(null);}} className="flex items-center space-x-3 group">
          <div className="w-10 h-10 bg-[#3D3D3D] rounded-full flex items-center justify-center text-white shadow-lg group-hover:rotate-90 transition-transform duration-500">
            <Compass size={20} />
          </div>
          <span className="font-bold tracking-tighter text-2xl uppercase italic hidden sm:block">Atlas</span>
        </button>

        {/* Menú Superior Integrado */}
        <nav className="flex items-center bg-white/50 p-1 rounded-2xl border border-stone-200/50 shadow-inner">
          <button 
            onClick={() => {setView('orbit'); setActiveNode(null);}}
            className={`px-5 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all flex items-center space-x-2 ${view === 'orbit' ? 'bg-[#3D3D3D] text-white shadow-lg' : 'text-stone-400 hover:text-stone-800'}`}
          >
            <LayoutGrid size={14} />
            <span className="hidden md:block">Mapa</span>
          </button>
          
          <button 
            onClick={() => setView('sovereignty')}
            className={`px-5 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all flex items-center space-x-2 ${view === 'sovereignty' ? 'bg-[#3D3D3D] text-white shadow-lg' : 'text-stone-400 hover:text-stone-800'}`}
          >
            <Server size={14} />
            <span className="hidden md:block">Soberanía</span>
          </button>

          <button 
            onClick={() => setView('contributions')}
            className={`px-5 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all flex items-center space-x-2 ${view === 'contributions' ? 'bg-[#3D3D3D] text-white shadow-lg' : 'text-stone-400 hover:text-stone-800'}`}
          >
            <MessageSquare size={14} />
            <span className="hidden md:block">Aportes</span>
          </button>
        </nav>
      </div>
      
      <div className="flex items-center space-x-4">
        <div className="bg-white/90 border border-stone-200 px-4 py-2 rounded-2xl shadow-sm hidden sm:block">
          <div className="flex items-center text-[#606C38] text-[9px] font-bold tracking-widest uppercase mb-1">
            <span className="w-2 h-2 bg-[#606C38] rounded-full animate-pulse mr-2"></span>
            Nodo Activo: {dataLocation.city}
          </div>
          <div className="text-[9px] text-stone-400 font-bold uppercase tracking-[0.18em]">
            {dataLocation.datacenter}
          </div>
        </div>
        <button className="w-10 h-10 rounded-full bg-white border border-stone-200 flex items-center justify-center text-stone-400 hover:text-[#D4A373] transition-colors shadow-sm">
          <Settings size={18} />
        </button>
      </div>
    </header>
  );
};

export default Header;