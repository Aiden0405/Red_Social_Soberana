import React, { useMemo, useState } from 'react';
import { BookOpen, MapIcon, Send, MessageSquare, ShieldCheck } from 'lucide-react';

const Contributions = ({ nodes, dataLocation }) => {
  const [selectedNodeId, setSelectedNodeId] = useState('all');

  const posts = useMemo(
    () => [
      {
        id: 1,
        author: 'Observatorio_Sur',
        nodeId: 1,
        text: 'Comparar fuentes del Sur Global reduce sesgos y abre análisis más equilibrados.'
      },
      {
        id: 2,
        author: 'Laboratorio_Comunal',
        nodeId: 2,
        text: 'Publicamos guía abierta para validar datos locales sin depender de APIs cerradas.'
      },
      {
        id: 3,
        author: 'Archivo_Vivo',
        nodeId: 3,
        text: 'Nueva colección oral sobre memoria barrial disponible para descarga comunitaria.'
      },
      {
        id: 4,
        author: 'Infra_Soberana',
        nodeId: 4,
        text: 'Se documentó la arquitectura de respaldo distribuido para auditoría ciudadana.'
      }
    ],
    []
  );

  const visiblePosts =
    selectedNodeId === 'all' ? posts : posts.filter((post) => post.nodeId === selectedNodeId);

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 animate-in fade-in duration-500 pb-40">
      <div className="text-center mb-16 space-y-4">
        <h2 className="text-6xl font-light tracking-tight text-[#3D3D3D]">Confluencia</h2>
        <p className="text-[#9D8189] font-bold uppercase tracking-[0.4em] text-[10px]">Aportes colectivos sin recomendación forzada</p>
      </div>

      <div className="mb-8 p-6 bg-white/70 rounded-[2rem] border border-stone-100 shadow-sm">
        <p className="text-[10px] uppercase tracking-[0.25em] font-bold text-stone-400 mb-4">Filtro manual por nodo</p>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedNodeId('all')}
            className={`px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-wider border transition-all ${
              selectedNodeId === 'all' ? 'bg-[#3D3D3D] text-white border-[#3D3D3D]' : 'bg-white text-stone-500 border-stone-200'
            }`}
          >
            Todos
          </button>
          {nodes.map((node) => (
            <button
              key={node.id}
              onClick={() => setSelectedNodeId(node.id)}
              className={`px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-wider border transition-all ${
                selectedNodeId === node.id ? 'bg-[#3D3D3D] text-white border-[#3D3D3D]' : 'bg-white text-stone-500 border-stone-200'
              }`}
            >
              {node.title}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-10">
        <div className="bg-white p-12 rounded-[4rem] border border-stone-100 shadow-sm flex flex-col space-y-6 focus-within:shadow-2xl transition-all">
          <textarea 
            placeholder="Inicia una reflexión soberana..."
            className="w-full bg-transparent border-none focus:ring-0 text-2xl resize-none h-32 placeholder:text-stone-300 font-light"
          ></textarea>
          <div className="flex justify-between items-center pt-8 border-t border-stone-50">
            <div className="flex space-x-4 text-stone-300">
              <button className="p-3 hover:bg-stone-50 rounded-2xl"><BookOpen size={20}/></button>
              <button className="p-3 hover:bg-stone-50 rounded-2xl"><MapIcon size={20}/></button>
            </div>
            <button className="bg-[#3D3D3D] text-white px-10 py-4 rounded-full font-bold text-[10px] tracking-widest flex items-center space-x-3 hover:bg-[#9D8189] transition-all shadow-xl">
              <span>PUBLICAR APORTE</span>
              <Send size={16} />
            </button>
          </div>
        </div>

        {visiblePosts.map((post) => {
          const node = nodes.find((item) => item.id === post.nodeId);

          return (
            <div key={post.id} className="bg-white/40 backdrop-blur-sm p-12 rounded-[5rem] border border-white shadow-sm hover:translate-y-[-5px] transition-all">
            <div className="flex items-center space-x-6 mb-8">
              <div className={`w-14 h-14 rounded-[2rem] bg-gradient-to-br ${node.color} shadow-lg`}></div>
              <div>
                <div className="font-bold text-base text-[#3D3D3D]">{post.author}</div>
                <div className="text-[10px] text-[#9D8189] font-bold tracking-[0.2em] uppercase">Nodo {node.title} • {dataLocation.city}</div>
              </div>
            </div>
            <p className="text-stone-700 leading-relaxed text-2xl mb-8 font-light italic">
              "{post.text}"
            </p>
            <div className="flex space-x-10 text-stone-400 border-t border-stone-100 pt-8">
              <button className="flex items-center space-x-3 hover:text-[#D4A373] transition-colors">
                <MessageSquare size={22} />
                <span className="text-[11px] font-bold uppercase tracking-widest">12 Diálogos</span>
              </button>
              <button className="flex items-center space-x-3 hover:text-[#606C38] transition-colors">
                <ShieldCheck size={22} />
                <span className="text-[11px] font-bold uppercase tracking-widest">Verificado</span>
              </button>
            </div>
          </div>
          );
        })}
      </div>
    </div>
  );
};

export default Contributions;