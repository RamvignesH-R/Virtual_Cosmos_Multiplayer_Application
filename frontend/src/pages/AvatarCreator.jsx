import React, { useState } from 'react';
import { User, Shirt, Smile, Gem, LogIn, ChevronRight, Crown, Menu } from 'lucide-react';
import PlayerSprite from '../components/PlayerSprite';

const CATEGORIES = [
  { id: 'skinColor', label: 'Complexion', icon: <Smile className="w-5 h-5" /> },
  { id: 'hairStyle', label: 'Hairstyles', icon: <User className="w-5 h-5" /> },
  { id: 'outfitStyle', label: 'Wardrobe', icon: <Shirt className="w-5 h-5" /> },
  { id: 'outfitColor', label: 'Outfit Dye', icon: <Gem className="w-5 h-5" /> },
  { id: 'accessory', label: 'Accessories', icon: <Crown className="w-5 h-5" /> },
];

export const AVATAR_MAP = {
  skinColor: [
    { id: '#f9c9b6', name: 'Alabaster' },
    { id: '#f3b092', name: 'Tan' },
    { id: '#c68642', name: 'Olive/Medium' },
    { id: '#8d5524', name: 'Espresso' },
  ],
  hairStyle: [
    { id: 'short', name: 'Neat Trim', hairColor: '#1e293b' },
    { id: 'mohawk', name: 'Spike Punk', hairColor: '#ef4444' },
    // Fully focused female options
    { id: 'bob', name: 'Bob Cut', hairColor: '#eab308' },
    { id: 'long', name: 'Long Flowing', hairColor: '#451a03' },
    { id: 'ponytail', name: 'Ponytail', hairColor: '#d946ef' },
    { id: 'none', name: 'Bald/Shaved', hairColor: 'transparent' }
  ],
  outfitStyle: [
    { id: 'dress', name: 'Flowing Dress' },
    { id: 'hoodie', name: 'Oversize Hoodie' },
    { id: 'shirt', name: 'Classic Shirt' }
  ],
  outfitColor: [
    { id: '#3b82f6', name: 'Ocean Blue' },
    { id: '#ec4899', name: 'Hot Pink' },
    { id: '#a855f7', name: 'Royal Purple' },
    { id: '#10b981', name: 'Emerald' },
    { id: '#f59e0b', name: 'Amber' },
    { id: '#1e293b', name: 'Midnight' }
  ],
  accessory: [
    { id: 'none', name: 'None' },
    { id: 'glasses', name: 'Smart Glasses' },
    { id: 'shades', name: 'Cool Shades' },
    { id: 'flower', name: 'Hair Flower' }
  ]
};

export default function AvatarCreator({ onJoin }) {
  const [username, setUsername] = useState('');
  const [activeTab, setActiveTab] = useState('hairStyle');

  // Strictly controlled state for pure rendering stability
  const [selections, setSelections] = useState({
    skinColor: '#f9c9b6',
    hairStyle: 'long',
    hairColor: '#451a03',
    outfitStyle: 'dress',
    outfitColor: '#a855f7',
    accessory: 'flower'
  });

  const handleSelect = (optionId) => {
    setSelections(prev => {
        const next = { ...prev, [activeTab]: optionId };
        // Smart tinting for quick visuals
        if (activeTab === 'hairStyle') {
           const info = AVATAR_MAP.hairStyle.find(o => o.id === optionId);
           if (info?.hairColor) next.hairColor = info.hairColor;
        }
        return next;
    });
  };

  const handleJoin = () => {
    if (username.trim()) {
      onJoin({ username, avatarSettings: selections });
    }
  };

  return (
    <div className="w-full h-full bg-[#f4f4f9] flex flex-col items-center p-6 lg:p-12 overflow-y-auto font-sans relative">
      <div className="absolute top-0 w-full h-[300px] bg-indigo-600 rounded-b-[60px] md:rounded-b-[100px] shadow-lg pointer-events-none z-0"></div>

      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl shadow-indigo-900/10 border-0 p-5 mb-8 flex flex-col md:flex-row justify-between items-center z-10">
        <h1 className="text-3xl font-black tracking-tighter text-indigo-900 mb-4 md:mb-0 px-4">
          CITIZEN <span className="text-indigo-500">CREATOR</span>
        </h1>
        <div className="flex bg-gray-50 rounded-xl border-2 border-gray-100 p-2 items-center w-full md:w-[350px]">
            <User className="h-6 w-6 text-indigo-400 mx-2" />
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="bg-transparent text-gray-800 font-bold text-lg placeholder-gray-400 focus:outline-none w-full"
              placeholder="Enter your Codename..."
              autoFocus
            />
        </div>
      </div>

      <div className="w-full max-w-5xl flex flex-col lg:flex-row gap-6 h-auto z-10">
        
        {/* LEFT NAV PANEL */}
        <div className="w-full lg:w-72 flex flex-col gap-3">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`
                flex items-center p-4 rounded-2xl font-bold text-[17px] transition-all border-2
                ${activeTab === cat.id 
                  ? 'bg-indigo-50 border-indigo-500 text-indigo-700 shadow-md translate-x-2' 
                  : 'bg-white border-transparent text-gray-500 hover:bg-gray-50 hover:border-gray-200'}
              `}
            >
              <div className={`mr-4 p-2 rounded-lg ${activeTab === cat.id ? 'bg-indigo-100 text-indigo-600' : 'bg-gray-100 text-gray-400'}`}>
                 {cat.icon}
              </div>
              {cat.label}
              {activeTab === cat.id && <ChevronRight className="ml-auto opacity-50" />}
            </button>
          ))}
          
          <div className="mt-4 flex-1 flex flex-col justify-end">
            <button
              onClick={handleJoin}
              disabled={!username.trim()}
              className="w-full py-5 rounded-2xl font-black text-xl uppercase tracking-wider bg-emerald-500 hover:bg-emerald-400 text-white shadow-xl shadow-emerald-500/30 active:scale-95 disabled:opacity-50 disabled:active:scale-100 transition-all flex items-center justify-center border-b-4 border-emerald-700 active:border-b-0"
            >
              <LogIn className="mr-3" size={28} /> Execute Launch
            </button>
          </div>
        </div>

        {/* MIDDLE SPRITE WARDROBE PREVIEW */}
        <div className="w-full lg:w-[380px] bg-white rounded-[2rem] border-[3px] border-gray-100 p-8 shadow-xl shadow-gray-200/50 flex flex-col items-center justify-center relative shadow-inner">
             <div className="absolute top-6 left-8 font-black text-gray-300 uppercase tracking-widest text-sm">Character Viewer</div>
             
             <div className="relative flex flex-col items-center justify-end mt-12 mb-8 w-56 h-64 scale-110">
                 <div className="w-[80px] h-[15px] bg-black/10 rounded-full blur-[3px] absolute -bottom-4"></div>
                 {/* Flawless Vector Component */}
                 <div className="w-[140px] h-[200px] z-10 animate-gamewalk" style={{ transformOrigin: 'bottom center' }}>
                    <PlayerSprite {...selections} />
                 </div>
             </div>

             <div className="mt-4 px-8 py-3 bg-gray-900 rounded-full font-bold text-white shadow-lg text-lg tracking-wide z-10">
               {username || 'Anonymous Participant'}
             </div>
        </div>

        {/* RIGHT CATEGORY OPTIONS */}
        <div className="flex-1 bg-white rounded-[2rem] border-[3px] border-gray-100 p-6 overflow-y-auto shadow-xl shadow-gray-200/50">
          <h2 className="text-xl font-black text-gray-800 mb-6 flex items-center gap-2 border-b-2 border-gray-100 pb-4">
            SELECT <span className="text-indigo-500 uppercase">{CATEGORIES.find(c => c.id === activeTab).label}</span>
          </h2>
          
          <div className="grid grid-cols-2 gap-4">
             {AVATAR_MAP[activeTab].map(opt => {
               const isSelected = selections[activeTab] === opt.id;
               let localConfig = { ...selections, [activeTab]: opt.id };
               if (activeTab === 'hairStyle' && opt.hairColor) localConfig.hairColor = opt.hairColor;

               return (
                 <button
                   key={opt.id}
                   onClick={() => handleSelect(opt.id)}
                   className={`
                     relative rounded-2xl flex flex-col items-center justify-center p-3 text-center shadow-sm hover:shadow-md transition-all border-2
                     ${isSelected ? 'bg-indigo-600 border-indigo-700 text-white transform -translate-y-1' : 'bg-gray-50 border-gray-200 text-gray-700 hover:border-indigo-300'}
                   `}
                 >
                   {/* Tiny rendering of the character subset */}
                   <div className="w-[60px] h-[90px] pointer-events-none drop-shadow-md mb-2">
                      <PlayerSprite {...localConfig} />
                   </div>
                   <span className="font-bold text-[13px] tracking-tight">{opt.name}</span>
                 </button>
               )
             })}
          </div>
        </div>
      </div>
    </div>
  );
}
