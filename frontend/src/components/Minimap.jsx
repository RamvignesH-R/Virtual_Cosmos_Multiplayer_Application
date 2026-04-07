import React from 'react';

export default function Minimap({ players, meId, worldSize }) {
   return (
      <div className="absolute bottom-8 left-8 w-[220px] h-[220px] bg-[#022c22]/85 backdrop-blur-md rounded-full border-[8px] border-[#064e3b]/90 shadow-2xl shadow-emerald-900/50 overflow-hidden flex items-center justify-center z-50 pointer-events-none">
         
         {/* Radar Sweep Effect */}
         <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
             <div className="w-[100%] h-[100%] border border-emerald-500/20 rounded-full"></div>
             <div className="w-[80%] h-[80%] absolute border border-emerald-500/10 rounded-full"></div>
             <div className="w-[50%] h-[50%] absolute border border-emerald-500/30 rounded-full border-dashed animate-[spin_10s_linear_infinite_reverse]"></div>
             <div className="w-[20%] h-[20%] absolute border border-emerald-500/20 rounded-full"></div>
             <div className="w-full absolute h-[1px] bg-emerald-500/20"></div>
             <div className="h-full absolute w-[1px] bg-emerald-500/20"></div>
         </div>
         
         <div className="absolute w-[220px] h-[220px] rounded-full border-t-[4px] border-emerald-400 rotate-0 animate-[spin_3s_linear_infinite] mix-blend-screen origin-center" style={{ background: 'conic-gradient(from 0deg, transparent 50%, rgba(52,211,153,0.3) 100%)' }}></div>

         {/* Plot Absolute Map Coordinates Mathematically */}
         <div className="relative w-full h-full pointer-events-none">
            {Object.values(players).map(p => {
               const isMe = p.id === meId;
               // Extrapolate massive World Size into small precise 0-100% boundary
               const leftPercent = (p.x / worldSize) * 100;
               const topPercent  = (p.y / worldSize) * 100;
               
               return (
                  <div 
                     key={p.id}
                     className={`absolute rounded-full transform -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_0_8px_rgba(0,0,0,1)] ${isMe ? 'w-[16px] h-[16px] bg-white z-20 shadow-lg shadow-white/50' : 'w-[10px] h-[10px] bg-rose-500 z-10 shadow-md shadow-rose-500/50'}`}
                     style={{ left: `${leftPercent}%`, top: `${topPercent}%` }}
                  >
                     <div className={`absolute -inset-1 rounded-full animate-ping opacity-60 ${isMe ? 'bg-white' : 'bg-rose-500'}`}></div>
                  </div>
               )
            })}
         </div>

         {/* Map Interface Graphics */}
         <div className="absolute top-[8%] text-[8px] font-black tracking-[0.2em] text-emerald-500/80 uppercase">Satellite Link</div>
         <div className="absolute bottom-[8%] text-[10px] font-black tracking-widest text-emerald-500 uppercase opacity-90 drop-shadow">Global Radar</div>
      </div>
   );
}
