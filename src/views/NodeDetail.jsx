import React from 'react';
import { ArrowLeft, CircleDot, Eye, Shield } from 'lucide-react';

const NodeDetail = ({ activeNode, setView }) => {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12 animate-in slide-in-from-right-8 duration-500 pb-40">
      <button onClick={() => setView('orbit')} className="mb-16 flex items-center space-x-3 text-[#9D8189] font-bold text-[11px] uppercase tracking-[0.3em] hover:text-[#3D3D3D] transition-all group">
        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
        <span>Volver a la Constelación</span>
      </button>
      <div className="space-y-12">
        <div className="space-y-6">
          <div className={`w-28 h-28 rounded-[4rem] bg-gradient-to-br ${activeNode.color} flex items-center justify-center text-white shadow-3xl`}>
            {activeNode.icon}
          </div>
          <h2 className="text-5xl sm:text-7xl font-light tracking-tighter text-[#3D3D3D] leading-none">{activeNode.title}</h2>
          <p className="text-2xl text-stone-400 font-light leading-snug max-w-3xl">{activeNode.desc}</p>
          <p className="text-base text-stone-600 leading-relaxed max-w-3xl">{activeNode.purpose}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="p-8 bg-white rounded-[3rem] border border-stone-100 shadow-sm">
            <div className="flex items-center gap-3 mb-5 text-[#4D6A6D]">
              <CircleDot size={18} />
              <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold">Interacciones del Nodo</h3>
            </div>
            <ul className="space-y-3 text-stone-600 leading-relaxed">
              {activeNode.actions.map((action) => (
                <li key={action} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#D4A373]"></span>
                  <span>{action}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="p-6 bg-white rounded-[3rem] border border-stone-100 shadow-sm space-y-5">
            <div className="flex items-center gap-3 text-[#9D8189]">
              <Eye size={18} />
              <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold">Estética de la Calma</h3>
            </div>
            <p className="text-stone-600 leading-relaxed">{activeNode.calmDesign}</p>
            <div className="flex items-center gap-3 text-[#606C38] pt-3 border-t border-stone-100">
              <Shield size={18} />
              <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold">Soberanía de Infraestructura</h3>
            </div>
            <p className="text-stone-600 leading-relaxed">{activeNode.sovereignty}</p>
          </section>

          {activeNode.details && (
            <section className="p-8 bg-white rounded-[2rem] border border-stone-100 shadow-sm">
              <h4 className="text-[11px] uppercase tracking-[0.18em] font-bold text-stone-400 mb-3">Detalles y ejemplos</h4>
              <ul className="list-inside list-disc space-y-2 text-stone-600">
                {activeNode.details.map((d, idx) => (
                  <li key={idx}>{d}</li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <div className="p-10 sm:p-14 bg-white rounded-[4rem] border border-stone-100 shadow-sm text-stone-600 leading-relaxed text-xl sm:text-2xl font-light italic">
          "La comunidad decide qué priorizar y cómo participar. La interfaz acompaña la reflexión, no la adicción."
        </div>
      </div>
    </div>
  );
};

export default NodeDetail;