import React, { useMemo } from 'react';

const SEED = 4220; // Stable universe seed
function random(seed) {
  let x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

export default function MapEnvironment({ size }) {
  const props = useMemo(() => {
    let elements = [];
    let currentSeed = SEED;
    
    // Generate 350 random nature props spanning the huge 3000px world
    for (let i = 0; i < 350; i++) {
       const x = random(currentSeed++) * size;
       const y = random(currentSeed++) * size;
       const typeRand = random(currentSeed++);
       
       let type = 'flower';
       if (typeRand > 0.85) type = 'pine';
       else if (typeRand > 0.65) type = 'oak';
       else if (typeRand > 0.35) type = 'bush';
       else if (typeRand > 0.15) type = 'rock';

       elements.push({ id: i, x, y, type });
    }
    
    // Natively Z-Sort by vertical Y position! This guarantees correct overlapping depth!
    return elements.sort((a, b) => a.y - b.y);
  }, [size]);

  // Very performant landscape rendering using pure absolute positioning
  return (
    <div 
       className="w-full h-full absolute inset-0 z-0 bg-[#A6D671]"
       style={{
          // Massive repeating lush grass visual texture
          backgroundImage: `
             radial-gradient(#96C661 15%, transparent 16%), 
             radial-gradient(#96C661 15%, transparent 16%)
          `,
          backgroundSize: `80px 80px`,
          backgroundPosition: `0 0, 40px 40px`,
       }}
    >
       {props.map(prop => {
           let content;
           // SVG-CSS equivalent art structures
           switch (prop.type) {
              case 'pine':
                  content = (
                     <div className="relative w-[70px] h-[120px] drop-shadow-xl" style={{ transform: 'translate(-50%, -100%)' }}>
                        <div className="absolute bottom-0 left-1/2 w-4 h-12 bg-amber-900 rounded-sm -translate-x-1/2"></div>
                        <div className="absolute bottom-4 left-1/2 w-[80px] h-[80px] bg-emerald-800 rounded-full -translate-x-1/2"></div>
                        <div className="absolute bottom-12 left-1/2 w-[60px] h-[60px] bg-emerald-700 rounded-full -translate-x-1/2"></div>
                        <div className="absolute top-0 left-1/2 w-[40px] h-[40px] bg-emerald-600 rounded-full -translate-x-1/2"></div>
                     </div>
                  ); break;
              case 'oak':
                  content = (
                     <div className="relative w-[110px] h-[130px] drop-shadow-xl" style={{ transform: 'translate(-50%, -100%)' }}>
                        <div className="absolute bottom-0 left-1/2 w-8 h-12 bg-amber-900 rounded-sm -translate-x-1/2"></div>
                        <div className="absolute bottom-6 left-1/2 w-[110px] h-[90px] bg-lime-600 rounded-[50px] -translate-x-1/2 shadow-inner"></div>
                        <div className="absolute bottom-16 left-[30%] w-[60px] h-[60px] bg-lime-500 rounded-full -translate-x-1/2"></div>
                        <div className="absolute bottom-12 left-[70%] w-[50px] h-[50px] bg-lime-400 rounded-full -translate-x-1/2"></div>
                     </div>
                  ); break;
              case 'bush':
                  content = (
                     <div className="relative w-16 h-12 drop-shadow-lg" style={{ transform: 'translate(-50%, -100%)' }}>
                        <div className="absolute bottom-0 w-full h-full bg-green-600 rounded-[50svmax]"></div>
                        <div className="absolute bottom-2 left-2 w-10 h-8 bg-green-500 rounded-[50svmax]"></div>
                     </div>
                  ); break;
              case 'rock':
                  content = (
                     <div className="relative w-12 h-6 drop-shadow-lg" style={{ transform: 'translate(-50%, -100%)' }}>
                        <div className="absolute bottom-0 w-full h-full bg-gray-500 rounded-t-xl rounded-b-md"></div>
                        <div className="absolute bottom-1 left-2 w-8 h-4 bg-gray-400 rounded-t-xl"></div>
                     </div>
                  ); break;
              case 'flower':
                  content = (
                     <div className="relative w-4 h-4 opacity-90 transition-transform hover:scale-110" style={{ transform: 'translate(-50%, -100%)' }}>
                        <div className="w-full h-full bg-pink-400 rounded-full drop-shadow-sm"></div>
                        <div className="w-2 h-2 bg-yellow-300 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
                     </div>
                  ); break;
           }

           return (
              <div 
                 key={prop.id} 
                 className="absolute pointer-events-none"
                 style={{
                    left: `${prop.x}px`,
                    top: `${prop.y}px`,
                    // We lock the world element's strictly explicit Z-Index to its Y position! 
                    // This creates absolute 3D depth illusion alongside matching players across the identical metric!
                    zIndex: Math.floor(prop.y) 
                 }}
              >
                 {content}
              </div>
           );
       })}
    </div>
  );
}
