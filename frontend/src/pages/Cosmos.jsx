import React, { useEffect, useState, useRef } from 'react';
import { io } from 'socket.io-client';
import { LogOut } from 'lucide-react';
import ChatPanel from '../components/ChatPanel';
import PlayerSprite from '../components/PlayerSprite';
import MapEnvironment from '../components/MapEnvironment';
import Minimap from '../components/Minimap';

const SOCKET_URL = 'http://localhost:5000';
const WORLD_SIZE = 3000; // MASSIVE Dedicated 2D World Limits!

export default function Cosmos({ userData, onExit }) {
  const [socket, setSocket] = useState(null);
  const [players, setPlayers] = useState({});
  const [activeChat, setActiveChat] = useState(null);
  const [windowSize, setWindowSize] = useState({ width: window.innerWidth, height: window.innerHeight });

  // Direct DOM references to bypass React overhead during continuous physics loops
  const playersRef = useRef({}); 
  const playerDOMRefs = useRef({});
  const animationFrameRef = useRef(null);
  const activeChatRef = useRef(null);

  useEffect(() => {
    const handleResize = () => setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    playersRef.current = players;
  }, [players]);

  useEffect(() => {
    activeChatRef.current = activeChat;
  }, [activeChat]);

  useEffect(() => {
    const newSocket = io(SOCKET_URL);
    setSocket(newSocket);

    newSocket.on('connect', () => {
      newSocket.emit('join_cosmos', userData);
    });

    newSocket.on('init_players', (currentPlayers) => {
      setPlayers(currentPlayers);
    });

    newSocket.on('player_joined', (player) => {
      setPlayers(prev => ({ ...prev, [player.id]: player }));
    });

    newSocket.on('player_moved', ({ id, x, y }) => {
      setPlayers(prev => {
        if (!prev[id]) return prev;
        return { ...prev, [id]: { ...prev[id], x, y } };
      });
    });

    newSocket.on('player_left', (id) => {
      setPlayers(prev => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
    });

    newSocket.on('chat_connected', ({ roomId, partner }) => {
      setActiveChat({ roomId, partnerName: partner.username || 'Citizen' });
    });

    newSocket.on('chat_disconnected', () => {
      setActiveChat(null);
    });

    return () => newSocket.disconnect();
  }, [userData]);

  // Robust Native Game Loop running exclusively on Absolute Scrolling Viewport Calculations!
  useEffect(() => {
    const loop = () => {
      const state = playersRef.current;
      const myId = socket ? socket.id : null;
      let meWorldX = null;
      let meWorldY = null;
      
      // Pass 1: Solve all Player Physics and DOM Mapping inside the Absolute Space
      Object.keys(playerDOMRefs.current).forEach(id => {
         const domNode = playerDOMRefs.current[id];
         if (domNode && state[id]) {
           const targetX = state[id].x;
           const targetY = state[id].y;
           
           if (domNode._x === undefined) domNode._x = targetX;
           if (domNode._y === undefined) domNode._y = targetY;
           
           const dx = targetX - domNode._x;
           const dy = targetY - domNode._y;
           
           // Physics Lerp step for buttery smooth structural 2D movement
           domNode._x += dx * 0.35;
           domNode._y += dy * 0.35;
           
           const isWalking = Math.abs(dx) > 0.3 || Math.abs(dy) > 0.3;
           if (dx > 0) domNode._facingRight = true;
           else if (dx < 0) domNode._facingRight = false;
           
           // Apply ABSOLUTE WORLD Coordinates!
           domNode.style.transform = `translate(${domNode._x}px, ${domNode._y}px) translate(-50%, -100%)`;
           
           // Natively Depth Z-Sort exactly aligned to the World Elements mapped in MapEnvironment!
           // This guarantees perfect 2.5D visual illusions where character weaves behind/front of Trees natively!
           domNode.style.zIndex = Math.floor(domNode._y);

           const spriteWrapper = domNode.querySelector('.sprite-wrapper');
           if (spriteWrapper) {
              if (isWalking) spriteWrapper.classList.add('animate-gamewalk');
              else spriteWrapper.classList.remove('animate-gamewalk');
              spriteWrapper.style.transform = domNode._facingRight ? 'scaleX(-1)' : 'scaleX(1)';
           }
           
           // Execute Swinging Limbs explicitly via DOM 
           ['.leg-l', '.leg-r', '.hand-l', '.hand-r'].forEach(selector => {
               const lim = domNode.querySelector(selector);
               if(lim) {
                 lim.style.animationPlayState = isWalking ? 'running' : 'paused';
                 if (!isWalking) lim.style.transform = 'rotate(0deg) translateY(0px)';
               }
           });

           // Grab local coordinate state to execute Camera Math below
           if (id === myId) {
              meWorldX = domNode._x;
              meWorldY = domNode._y;
              
              // Bind absolute exact Proximity Aura perfectly to body origin frame seamlessly
              const aura = document.getElementById('proximity-aura');
              if (aura) {
                   aura.style.transform = `translate(${meWorldX}px, ${meWorldY - 75}px) translate(-50%, -50%)`;
              }
           }
         }
      });

      // Pass 2: Process Global Camera Scroll Physics relative to Main Player
      if (meWorldX !== null && meWorldY !== null) {
          // Calculate camera offset placing Player perfectly in dead-center of standard Monitor Viewport
          const targetCamX = meWorldX - windowSize.width / 2;
          const targetCamY = (meWorldY - 75) - windowSize.height / 2; 

          // Rigorously Block camera peering into the abyss boundary! 
          // If you reach an edge, your character moves, camera stops.
          const camX = Math.max(0, Math.min(WORLD_SIZE - windowSize.width, targetCamX));
          const camY = Math.max(0, Math.min(WORLD_SIZE - windowSize.height, targetCamY));

          const worldContainer = document.getElementById('world-container');
          if (worldContainer) {
              worldContainer.style.transform = `translate(${-camX}px, ${-camY}px)`;
          }
      }

      animationFrameRef.current = requestAnimationFrame(loop);
    };
    
    loop();
    return () => cancelAnimationFrame(animationFrameRef.current);
  }, [socket, windowSize]); 

  // Network Translation Context
  useEffect(() => {
    if (!socket) return;
    const SPEED = 7;
    const keys = { w: false, a: false, s: false, d: false, ArrowUp: false, ArrowLeft: false, ArrowDown: false, ArrowRight: false };

    const handleKeyDown = (e) => { 
      const isArrowKey = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key);
      if (e.target.tagName.toLowerCase() === 'input') {
         // If typing text, block WASD movement so words format correctly.
         // But ALWAYS allow Arrow Keys to override and initiate immediate walking!
         if (!isArrowKey) return;
      } 
      if (keys.hasOwnProperty(e.key.toLowerCase())) keys[e.key.toLowerCase()] = true; 
      if (keys.hasOwnProperty(e.key)) keys[e.key] = true; 
    };
    
    const handleKeyUp = (e) => { 
      const isArrowKey = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key);
      if (e.target.tagName.toLowerCase() === 'input') {
         if (!isArrowKey) return; 
      }
      if (keys.hasOwnProperty(e.key.toLowerCase())) keys[e.key.toLowerCase()] = false;
      if (keys.hasOwnProperty(e.key)) keys[e.key] = false; 
    };
    
    // Safety release for window blur events to completely halt character
    const handleBlur = () => {
       Object.keys(keys).forEach(k => keys[k] = false);
    }
    
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', handleBlur);

    let movementFrame;
    const updateMove = () => {
      let dx = 0, dy = 0;
      if (keys.w || keys.ArrowUp) dy -= SPEED;
      if (keys.s || keys.ArrowDown) dy += SPEED;
      if (keys.a || keys.ArrowLeft) dx -= SPEED;
      if (keys.d || keys.ArrowRight) dx += SPEED;

      if (dx !== 0 || dy !== 0) {
        const currentPlayers = playersRef.current;
        const me = currentPlayers[socket.id];
        if (me) {
          const newX = Math.max(100, Math.min(WORLD_SIZE - 100, me.x + dx));
          const newY = Math.max(100, Math.min(WORLD_SIZE - 100, me.y + dy));
          socket.emit('move', { x: newX, y: newY });
          setPlayers(prev => ({ ...prev, [socket.id]: { ...prev[socket.id], x: newX, y: newY } }));
        }
      }
      movementFrame = requestAnimationFrame(updateMove);
    };
    updateMove();

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', handleBlur);
      cancelAnimationFrame(movementFrame);
    };
  }, [socket]);

  const handleExit = () => {
     if (socket) socket.disconnect();
     if (onExit) onExit();
  };

  return (
    <div className="w-full h-full relative overflow-hidden bg-[#8cc364]">
      
      {/* THE ACTUAL WORLD CONTAINER - Dynamically Transform/Panned via the Native Game Camera */}
      <div id="world-container" className="absolute top-0 left-0 will-change-transform transform-gpu shadow-2xl" style={{ width: WORLD_SIZE, height: WORLD_SIZE }}>
         
         <MapEnvironment size={WORLD_SIZE} />

         {/* PERFECT PROXIMITY AURA */}
         {socket && players[socket.id] && (
           <div 
              id="proximity-aura"
              className="absolute border-[3px] border-blue-500/30 bg-blue-500/5 rounded-full pointer-events-none will-change-transform shadow-inner mix-blend-multiply"
              style={{ width: '300px', height: '300px', zIndex: 0 }}
           />
         )}

         {/* RENDER COMPOSITE SPRITES IDENTICALLY IN STATIC ABSOLUTE WORLD SPACE! */}
         <div className="absolute inset-0 pointer-events-none block z-10">
            {Object.values(players).map(p => {
               const isMe = socket && socket.id === p.id;
               return (
                 <div 
                   key={p.id} 
                   ref={el => playerDOMRefs.current[p.id] = el}
                   className="absolute top-0 left-0 flex flex-col items-center justify-end will-change-transform drop-shadow-2xl"
                 >
                    {/* Shadow Core Layer */}
                    <div className="absolute bottom-[0px] w-[50px] h-[12px] bg-black/25 rounded-full blur-[2px] z-0"></div>
                    
                    <div className="sprite-wrapper relative z-10 w-[100px] h-[150px] transition-transform duration-100 ease-out" style={{ transformOrigin: 'bottom center' }}>
                       <PlayerSprite {...p.avatarSettings} />
                    </div>
                    
                    <div className="absolute -bottom-8 px-4 py-1.5 bg-gray-900/90 rounded-full font-bold text-xs tracking-wider text-white shadow-lg z-20 whitespace-nowrap border border-gray-700 pointer-events-auto transition-transform active:scale-95">
                       {p.username} {isMe ? ' (You)' : ''}
                    </div>
                 </div>
               );
            })}
         </div>
      </div>

      {/* ----------- STATIC OVERLAYS BEYOND THE ENVIRONMENT ----------- */}
      
      <div className="absolute top-6 left-6 z-50 pointer-events-none flex flex-col items-start gap-2">
        <div className="bg-white/95 backdrop-blur-md px-6 py-4 rounded-2xl shadow-xl border border-gray-200">
          <h2 className="text-2xl font-black text-gray-900 tracking-tight flex items-center">
             VIRTUAL COSMOS
          </h2>
          <div className="mt-1 flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-emerald-500 animate-[pulse_2s_infinite] border-2 border-emerald-100 ring-2 ring-emerald-500/20"></span>
            <span className="text-sm font-bold text-gray-600 uppercase tracking-widest">{Object.keys(players).length} Citizen(s) Online</span>
          </div>
        </div>
      </div>

      <div className="absolute top-6 right-6 z-50">
        <button 
           onClick={handleExit}
           className="flex items-center gap-2 px-6 py-3 bg-white hover:bg-red-50 border-2 border-red-100 text-red-600 font-black rounded-2xl shadow-xl transition-all hover:scale-105 active:scale-95 uppercase tracking-wide cursor-pointer pointer-events-auto"
        >
           <LogOut className="w-5 h-5" strokeWidth={3} /> Abort Link
        </button>
      </div>

      {/* Full Map Radar Tracking System */}
      <Minimap players={players} meId={socket?.id} worldSize={WORLD_SIZE} />

      {activeChat && socket && (
        <div className="z-50 transition-all duration-300">
          <ChatPanel socket={socket} roomId={activeChat.roomId} partnerName={activeChat.partnerName} />
        </div>
      )}
    </div>
  );
}
