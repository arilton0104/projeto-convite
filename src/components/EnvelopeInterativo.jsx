import React, { useState } from 'react';

const EnvelopeInterativo = ({ isOpened, onOpen, onClose, onStartMusic }) => {
  const [isOpening, setIsOpening] = useState(false);

  const handleClick = () => {
    if (onStartMusic) onStartMusic();
    
    if (!isOpened && !isOpening) {
      setIsOpening(true);
      setTimeout(() => {
        onOpen();
        setIsOpening(false);
      }, 800);
    } else if (isOpened) {
      onClose();
    }
  };

  return (
    <div 
      className={`envelope-3d relative w-[85%] max-w-[280px] md:max-w-[350px] aspect-[3/2] cursor-pointer transition-all duration-1000 z-20 mx-auto animate-envelope-glow rounded-xl border border-magic-gold/20
        ${isOpened ? 'md:-translate-x-48 translate-y-32 md:translate-y-0 scale-90 opacity-70 z-0 hover:opacity-100 hover:scale-95' : 'hover:scale-105'}
      `}
      onClick={handleClick}
    >
      <div className={`relative w-full h-full rounded-lg shadow-2xl ${isOpened || isOpening ? 'is-opened' : ''}`}>
        
        {/* Back Flap */}
        <div className="absolute inset-0 bg-envelope-tex bg-cover bg-center rounded-lg shadow-inner z-10 brightness-75"></div>
        
        {/* Bottom Body Flap */}
        <div className="absolute inset-x-0 bottom-0 h-full bg-envelope-tex bg-cover bg-center [clip-path:polygon(0_0,50%_50%,100%_0,100%_100%,0_100%)] rounded-lg shadow-[0_-5px_15px_rgba(0,0,0,0.3)] z-30 brightness-95"></div>
        
        {/* Top Flap (Animated) */}
        <div className="flap-top-3d absolute inset-x-0 top-0 h-full bg-envelope-tex bg-cover bg-center [clip-path:polygon(0_0,100%_0,50%_50%)] z-40 rounded-t-lg drop-shadow-xl brightness-110 origin-top"></div>
        
        {/* Wax Seal */}
        {(!isOpened && !isOpening) && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-gradient-to-br from-red-500 to-red-900 rounded-full z-50 flex items-center justify-center text-magic-gold font-serif text-3xl font-bold shadow-[0_5px_15px_rgba(0,0,0,0.8),inset_0_0_10px_rgba(0,0,0,0.5)] border-2 border-red-950/50 animate-glimmer">
            M
            <div className="absolute inset-0 border border-magic-gold/40 rounded-full m-1"></div>
          </div>
        )}
      </div>
      
      {!isOpened && !isOpening && (
        <div className="absolute -bottom-14 left-1/2 -translate-x-1/2 w-max px-6 py-2 bg-black/60 backdrop-blur-sm rounded-full border border-magic-gold/60 text-white text-base font-semibold tracking-wider shadow-[0_0_20px_rgba(255,215,0,0.3)] animate-pulse cursor-pointer">
          ✨ Toque para abrir a magia ✨
        </div>
      )}
    </div>
  );
};

export default EnvelopeInterativo;
