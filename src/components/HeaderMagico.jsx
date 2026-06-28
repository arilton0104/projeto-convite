import React from 'react';

const HeaderMagico = ({ isOpened }) => {
  return (
    <header className={`hidden md:flex w-full justify-center pt-8 pb-4 z-20 transition-all duration-1000 ${isOpened ? 'opacity-0 -translate-y-10 pointer-events-none' : 'opacity-100 translate-y-0'}`}>
      <div className="text-center bg-white/10 backdrop-blur-sm px-8 py-3 rounded-full border border-magic-gold/30 shadow-[0_0_20px_rgba(255,215,0,0.15)] animate-pulse-slow">
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-magic-gold via-yellow-200 to-magic-gold">
          Você foi convidado!
        </h1>
        <p className="text-purple-200 mt-1 font-light tracking-widest text-sm md:text-base">
          Um evento mágico o aguarda...
        </p>
      </div>
    </header>
  );
};

export default HeaderMagico;
