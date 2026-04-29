import React from 'react';

const Constellation = ({ nodes, handleNodeClick }) => {
  return (
    <div className="min-h-[calc(100vh-6rem)] flex flex-col items-center justify-center relative animate-in fade-in duration-1000 px-4">
      <div className="text-center max-w-2xl mb-8 sm:mb-12 space-y-3">
        <p className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.35em] text-[#9D8189]">Nodos de Interacción</p>
        <h1 className="text-3xl sm:text-5xl font-light text-[#3D3D3D] tracking-tight">Tú eliges el rumbo de tu experiencia</h1>
        <p className="text-stone-500 leading-relaxed max-w-xl mx-auto">
          No hay recomendación forzada: cada nodo es un espacio temático autónomo para explorar el Mundo Multipolar con calma.
        </p>
      </div>

      <div className="relative w-80 h-80 sm:w-[520px] sm:h-[520px] flex items-center justify-center">
        
        {/* Círculos de Órbita Visuales */}
        <div className="absolute inset-0 border border-dashed border-stone-300 rounded-full opacity-30 animate-spin-slow"></div>
        <div className="absolute inset-[12%] border border-stone-200/60 rounded-full"></div>
        
        {/* Núcleo Central */}
        <div className="text-center z-20 bg-[#FAF7F2] p-8 rounded-full shadow-[0_0_80px_rgba(250,247,242,1)] border border-white/50">
          <h2 className="text-3xl sm:text-4xl font-light text-[#3D3D3D] tracking-tight">Confluencia</h2>
          <p className="text-[#9D8189] text-[10px] uppercase tracking-[0.45em] mt-2 font-bold">Territorio Multipolar</p>
        </div>

        {/* Mapeo Matemático Perfecto */}
        {nodes.map((node, index) => {
          const angle = (index * (360 / nodes.length)) * (Math.PI / 180);
          const radius = window.innerWidth < 640 ? 138 : 242;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;

          return (
            <button
              key={node.id}
              onClick={() => handleNodeClick(node)}
              className="absolute group transition-all duration-700 hover:scale-110 z-30 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A373]/50 rounded-[3rem]"
              style={{ transform: `translate(${x}px, ${y}px)` }}
            >
              <div className={`w-16 h-16 sm:w-24 sm:h-24 rounded-[2.5rem] bg-gradient-to-br ${node.color} shadow-2xl flex items-center justify-center text-white transition-all group-hover:rotate-12`}>
                {node.icon}
              </div>
              
              <div className="absolute top-[115%] left-1/2 -translate-x-1/2 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all bg-[#3D3D3D] text-white px-5 py-2 rounded-2xl text-[10px] font-bold uppercase tracking-widest z-[110] shadow-2xl translate-y-2 group-hover:translate-y-0">
                {node.title}
              </div>
            </button>
          );
        })}
      </div>

      <p className="mt-10 text-[11px] uppercase tracking-[0.2em] text-stone-400 text-center max-w-xl">
        Selecciona un nodo para abrir información estructurada, sin scroll infinito ni prioridades algorítmicas ocultas.
      </p>
    </div>
  );
};

export default Constellation;