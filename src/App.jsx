import React, { useState } from 'react';
import Header from './components/Header';
import DataTransparencyPanel from './components/DataTransparencyPanel';
import Constellation from './views/Constellation';
import Sovereignty from './views/Sovereignty';
import Contributions from './views/Contributions';
import NodeDetail from './views/NodeDetail';
import { nodes, locations } from './models/atlasData.jsx';

const App = () => {
  const [view, setView] = useState('orbit'); // 'orbit', 'node', 'sovereignty', 'contributions'
  const [activeNode, setActiveNode] = useState(null);
  const [dataLocation, setDataLocation] = useState(locations[0]);
  const [loading, setLoading] = useState(false);

  const handleNodeClick = (node) => {
    setActiveNode(node);
    setView('node');
  };

  const migrateData = (loc) => {
    setLoading(true);
    setTimeout(() => {
      setDataLocation(loc);
      setLoading(false);
    }, 1800);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#3D3D3D] font-sans selection:bg-[#D4A373]/30 relative overflow-x-hidden">
      
      {/* Fondos dinámicos */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-15%] right-[-10%] w-[60%] h-[60%] bg-[#D4A373]/5 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-15%] left-[-10%] w-[60%] h-[60%] bg-[#9D8189]/5 blur-[120px] rounded-full"></div>
      </div>

      <Header 
        view={view} 
        setView={setView} 
        setActiveNode={setActiveNode} 
        dataLocation={dataLocation} 
      />

      <main className="relative z-10 pt-24 min-h-screen pb-48 sm:pb-40">
        {view === 'orbit' && <Constellation nodes={nodes} handleNodeClick={handleNodeClick} />}
        {view === 'sovereignty' && <Sovereignty locations={locations} dataLocation={dataLocation} migrateData={migrateData} />}
        {view === 'contributions' && <Contributions nodes={nodes} dataLocation={dataLocation} />}
        {view === 'node' && activeNode && <NodeDetail activeNode={activeNode} setView={setView} />}
      </main>

      <DataTransparencyPanel dataLocation={dataLocation} />

      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 60s linear infinite;
        }
      `}</style>

      {/* Pantalla de Carga Global */}
      {loading && (
        <div className="fixed inset-0 bg-[#FAF7F2]/95 backdrop-blur-2xl z-[200] flex items-center justify-center animate-in fade-in duration-300">
          <div className="text-center space-y-10 max-w-sm p-16 bg-white rounded-[5rem] shadow-3xl border border-stone-100">
            <div className="w-20 h-20 border-2 border-stone-100 border-t-[#D4A373] rounded-full animate-spin mx-auto"></div>
            <div className="space-y-3">
              <p className="text-lg font-light tracking-[0.3em] text-[#3D3D3D] uppercase">Migrando Soberanía</p>
              <p className="text-[10px] text-[#9D8189] font-bold leading-relaxed uppercase tracking-[0.3em]">Cifrando datos en tránsito territorial...</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;