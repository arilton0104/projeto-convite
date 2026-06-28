import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full flex justify-center p-6 z-20 mt-auto relative">
      <div className="bg-black/40 backdrop-blur-md px-6 py-2 rounded-full border border-magic-gold/30 shadow-[0_0_15px_rgba(255,215,0,0.1)]">
        <p className="text-white/90 font-medium tracking-wide text-sm flex items-center gap-2 drop-shadow-lg">
          Desenvolvido por 
          <span className="font-bold text-magic-gold">Arilton Franco</span>
          <span className="animate-pulse">✨</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
