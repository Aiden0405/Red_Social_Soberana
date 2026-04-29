import React, { useMemo, useState } from 'react';
import { HardDrive, Scale, Clock3, ShieldCheck, ChevronUp, Server } from 'lucide-react';

const DataTransparencyPanel = ({ dataLocation }) => {
  const [open, setOpen] = useState(false);

  const localTime = useMemo(() => {
    try {
      return new Intl.DateTimeFormat('es-VE', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        timeZone: dataLocation.timezone
      }).format(new Date());
    } catch {
      return new Date().toLocaleTimeString('es-VE');
    }
  }, [dataLocation.timezone]);

  if (!open) {
    return (
      <button
        aria-label="Abrir panel de transparencia"
        onClick={() => setOpen(true)}
        className="fixed right-4 bottom-4 z-[130] w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/95 shadow-lg border border-stone-200 flex items-center justify-center"
      >
        <Server size={18} className="text-[#4D6A6D]" />
      </button>
    );
  }

  return (
    <aside className="fixed right-4 bottom-4 sm:right-8 sm:bottom-8 z-[120] w-[calc(100%-2rem)] sm:w-96 rounded-[1.25rem] border border-stone-200/70 bg-white/95 backdrop-blur-xl shadow-2xl">
      <div className="p-4 sm:p-6 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h3 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#3D3D3D]">Transparencia de Datos</h3>
            <span className="text-[9px] px-2 py-0.5 rounded-full bg-[#606C38]/10 text-[#606C38] font-bold tracking-wider uppercase">Tiempo Real</span>
          </div>
          <button aria-label="Cerrar panel de transparencia" onClick={() => setOpen(false)} className="p-2 rounded-md hover:bg-stone-100">
            <ChevronUp size={16} className="transform rotate-180" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-2 text-sm">
          <div className="flex items-start gap-3 p-2 rounded-2xl bg-stone-50/80">
            <HardDrive size={16} className="text-[#4D6A6D] mt-0.5" />
            <div>
              <p className="text-[10px] tracking-widest uppercase text-stone-400 font-bold">Almacenamiento físico</p>
              <p className="font-medium text-[#3D3D3D]">{dataLocation.datacenter} · {dataLocation.city}</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-2 rounded-2xl bg-stone-50/80">
            <Scale size={16} className="text-[#9D8189] mt-0.5" />
            <div>
              <p className="text-[10px] tracking-widest uppercase text-stone-400 font-bold">Jurisdicción activa</p>
              <p className="font-medium text-[#3D3D3D]">{dataLocation.jurisdiction}</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-2 rounded-2xl bg-stone-50/80">
            <Clock3 size={16} className="text-[#D4A373] mt-0.5" />
            <div>
              <p className="text-[10px] tracking-widest uppercase text-stone-400 font-bold">Hora local del nodo</p>
              <p className="font-medium text-[#3D3D3D]">{localTime} ({dataLocation.code})</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-2 rounded-2xl bg-[#606C38]/5 border border-[#606C38]/15">
            <ShieldCheck size={16} className="text-[#606C38] mt-0.5" />
            <div>
              <p className="text-[10px] tracking-widest uppercase text-[#606C38] font-bold">Política operativa</p>
              <p className="font-medium text-[#3D3D3D]">Sin venta de datos y sin recomendación algorítmica forzada.</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default DataTransparencyPanel;
