import React from 'react';

// Highly-polished SVG 2D Full Body Character
export default function PlayerSprite({ 
  skinColor = '#f9c9b6', 
  hairStyle = 'short', 
  hairColor = '#451a03',
  outfitStyle = 'shirt',
  outfitColor = '#3b82f6',
  accessory = 'none' 
}) {

  const renderHair = () => {
    switch(hairStyle) {
      case 'short':
        return (
          <g>
            <path d="M 22 45 C 20 10, 80 10, 78 45 L 70 30 C 60 20, 40 20, 30 30 Z" fill={hairColor} />
            <path d="M 22 45 Q 30 20, 50 25 Q 70 20, 78 45 Q 50 30, 22 45 Z" fill={hairColor} />
          </g>
        );
      case 'mohawk':
        return (
          <g>
            {/* Clean shaved base */}
            <path d="M 22 45 C 20 10, 80 10, 78 45 L 70 30 C 60 20, 40 20, 30 30 Z" fill={skinColor} stroke="rgba(0,0,0,0.1)" strokeWidth="2" />
            {/* Big spike */}
            <path d="M 40 25 L 50 -5 L 60 25 Z" fill={hairColor} />
            <path d="M 45 30 L 50 5 L 55 30 Z" fill={hairColor} opacity="0.8" />
          </g>
        );
      case 'long':
        return (
          <g>
            {/* Flowing back hair */}
            <path d="M 20 40 C 10 70, 20 90, 30 95 C 25 80, 25 60, 25 40 Z" fill={hairColor} />
            <path d="M 80 40 C 90 70, 80 90, 70 95 C 75 80, 75 60, 75 40 Z" fill={hairColor} />
            {/* Top scalp */}
            <path d="M 22 45 C 20 10, 80 10, 78 45 C 60 25, 40 25, 22 45 Z" fill={hairColor} />
          </g>
        );
      case 'bob':
        return (
          <g>
            <path d="M 18 45 C 10 60, 30 70, 35 60 C 25 40, 40 10, 70 20 C 85 25, 80 50, 82 45 C 90 20, 70 -5, 40 0 C 15 5, 10 30, 18 45 Z" fill={hairColor} />
          </g>
        );
      case 'ponytail':
        return (
          <g>
            <path d="M 22 45 C 20 10, 80 10, 78 45 C 60 25, 40 25, 22 45 Z" fill={hairColor} />
            {/* Back ponytail (swings loosely if needed, drawn behind body) */}
            <circle cx="85" cy="40" r="12" fill={hairColor} />
            <path d="M 85 40 Q 100 60, 90 80 Q 80 70, 85 40 Z" fill={hairColor} />
          </g>
        );
      default: return null;
    }
  };

  const renderOutfit = () => {
    switch (outfitStyle) {
      case 'shirt':
        return (
          <g>
            <rect x="25" y="60" width="50" height="40" rx="15" fill={outfitColor} />
            <rect x="20" y="65" width="60" height="15" rx="7" fill={outfitColor} />
          </g>
        );
      case 'dress':
        return (
          <g>
            <path d="M 35 60 L 65 60 C 70 60, 80 80, 85 110 C 85 115, 15 115, 15 110 C 20 80, 30 60, 35 60 Z" fill={outfitColor} />
            {/* Cute ruffle */}
            <path d="M 35 110 Q 50 120 65 110" stroke="rgba(0,0,0,0.1)" strokeWidth="4" fill="none" /> 
            <circle cx="50" cy="80" r="5" fill="rgba(255,255,255,0.3)" />
            <circle cx="50" cy="95" r="5" fill="rgba(255,255,255,0.3)" />
          </g>
        );
      case 'hoodie':
        return (
          <g>
            {/* Heavy Torso */}
            <rect x="20" y="60" width="60" height="45" rx="18" fill={outfitColor} />
            {/* Drawstrings */}
            <path d="M 40 60 L 40 85 M 60 60 L 60 85" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
            {/* Pocket */}
            <path d="M 30 85 Q 50 100 70 85 L 65 100 L 35 100 Z" fill="rgba(0,0,0,0.2)" />
          </g>
        );
    }
  };

  return (
    <svg viewBox="0 0 100 150" className="w-full h-full drop-shadow-lg overflow-visible">
      
      {/* Dynamic Legs - Attached to native pure CSS animation classes injected via JS Loop */}
      <rect x="35" y="90" width="12" height="45" rx="6" fill="#1e293b" className="leg-l origin-top" />
      <rect x="53" y="90" width="12" height="45" rx="6" fill="#1e293b" className="leg-r origin-top" />

      {/* Backpack/Hair extensions trailing behind */}
      {hairStyle === 'ponytail' && (
         <path d="M 70 40 Q 90 70, 75 90 Q 60 70, 70 40 Z" fill={hairColor} />
      )}

      {/* Outfits (Dress covers parts of the leg) */}
      {renderOutfit()}

      {/* Floating Cute Hands */}
      <rect x="18" y="75" width="12" height="12" rx="6" fill={skinColor} className="hand-l origin-top drop-shadow" />
      <rect x="70" y="75" width="12" height="12" rx="6" fill={skinColor} className="hand-r origin-top drop-shadow" />

      {/* Head */}
      <circle cx="50" cy="38" r="28" fill={skinColor} />
      
      {/* Face (Eyes/Blush/Mouth) */}
      <circle cx="40" cy="35" r="4.5" fill="#171717" />
      <circle cx="60" cy="35" r="4.5" fill="#171717" />
      <ellipse cx="33" cy="45" rx="5" ry="3" fill="#ff4d4d" opacity="0.3" />
      <ellipse cx="67" cy="45" rx="5" ry="3" fill="#ff4d4d" opacity="0.3" />
      <path d="M 45 47 Q 50 55 55 47" stroke="#171717" strokeWidth="2.5" fill="none" strokeLinecap="round" />

      {/* Hair Component */}
      {renderHair()}

      {/* Accessories */}
      {accessory === 'glasses' && (
         <g>
           <rect x="33" y="27" width="14" height="14" rx="4" fill="none" stroke="#fff" strokeWidth="3" />
           <rect x="53" y="27" width="14" height="14" rx="4" fill="none" stroke="#fff" strokeWidth="3" />
           <path d="M 47 34 L 53 34 M 33 34 L 20 34 M 67 34 L 80 34" stroke="#fff" strokeWidth="3" />
         </g>
      )}
      {accessory === 'shades' && (
         <g>
           <rect x="33" y="30" width="15" height="10" rx="3" fill="#171717" />
           <rect x="52" y="30" width="15" height="10" rx="3" fill="#171717" />
           <path d="M 48 35 L 52 35 M 33 35 L 18 30 M 67 35 L 82 30" stroke="#171717" strokeWidth="3" />
         </g>
      )}
      {accessory === 'flower' && (
         <g transform="translate(65, 10)">
           <circle cx="0" cy="-5" r="5" fill="#fbbf24" />
           <circle cx="-5" cy="0" r="5" fill="#fbbf24" />
           <circle cx="5" cy="0" r="5" fill="#fbbf24" />
           <circle cx="0" cy="5" r="5" fill="#fbbf24" />
           <circle cx="0" cy="0" r="4" fill="#f43f5e" />
         </g>
      )}
    </svg>
  );
}
