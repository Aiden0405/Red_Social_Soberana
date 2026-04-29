import React from 'react';
import { Globe, MapIcon, ShieldCheck, Info } from 'lucide-react';

const Sovereignty = ({ locations, dataLocation, migrateData }) => {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12 animate-in slide-in-from-bottom-4 pb-32">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        
        {/* Radar Estático */}
        <div className="lg:sticky lg:top-32 bg-[#3D3D3D] aspect-square rounded-[4rem] flex flex-col items-center justify-center overflow-hidden shadow-2xl border-8 border-white">
           <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#FAF7F2_1px,transparent_1px)] [background-size:20px_20px]"></div>
           <div className="absolute w-[180%] h-[180%] bg-gradient-to-r from-transparent via-[#D4A373]/10 to-transparent animate-spin-slow"></div>
           <Globe size={180} strokeWidth={0.5} className="text-white opacity-20" />
           <div className="absolute text-[#D4A373] animate-pulse">
              <MapIcon size={48} />
           </div>
           <div className="mt-8 bg-black/40 backdrop-blur-md px-6 py-2 rounded-full border border-white/10 text-[9px] font-bold tracking-[0.3em] text-white uppercase">
              Sistema de Soberanía Activo
           </div>
        </div>

        {/* Lista Scrollable */}
        <div className="space-y-10">
          <div className="space-y-3">
            <h2 className="text-5xl font-light text-[#3D3D3D]">Residencia Digital</h2>
            <p className="text-[#9D8189] font-medium text-lg">Define el punto geofísico de tu infraestructura.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {locations.map(loc => (
              <button
                key={loc.city}
                onClick={() => migrateData(loc)}
                className={`p-8 rounded-[3.5rem] border transition-all text-left relative overflow-hidden group ${dataLocation.city === loc.city ? 'bg-white border-[#D4A373] shadow-2xl ring-4 ring-[#D4A373]/5' : 'bg-white/50 border-stone-200 hover:border-[#D4A373]/30'}`}
              >
                <div className="flex justify-between items-start mb-4">
                  <span className="text-[10px] font-bold text-stone-300 tracking-widest uppercase">{loc.code}</span>
                  {dataLocation.city === loc.city && <div className="w-2 h-2 bg-[#606C38] rounded-full"></div>}
                </div>
                <div className="text-2xl font-medium text-[#3D3D3D] mb-1">{loc.city}</div>
                <div className="text-[11px] text-[#9D8189] font-bold uppercase tracking-[0.2em]">{loc.region}</div>
              </button>
            ))}
          </div>

          <div className="p-10 bg-white rounded-[4rem] border border-stone-100 shadow-sm space-y-6">
            <div className="flex items-center space-x-3 text-[#D4A373]">
              <div className="p-3 bg-[#D4A373]/10 rounded-2xl"><Info size={24} /></div>
              <span className="font-bold text-xs uppercase tracking-widest">Soberanía Tecnológica</span>
            </div>
            <p className="text-sm text-stone-500 leading-relaxed italic border-l-2 border-[#D4A373]/20 pl-6">
              "Al migrar tu nodo, te acoges a las leyes de {dataLocation.city}. Tu información deja de ser procesada por algoritmos de vigilancia centralizada y pasa a ser resguardada en territorio soberano."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sovereignty;