import React from 'react';

const BotaoInterativo = ({ href, texto, primario, onClick }) => {
  return (
    <a 
      href={href} 
      onClick={onClick}
      target="_blank" 
      rel="noopener noreferrer"
      className={`relative w-full py-3 px-6 rounded-full font-bold text-lg transition-transform hover:-translate-y-1 overflow-hidden group
        ${primario 
          ? 'bg-gradient-to-r from-magic-secondary to-magic-primary text-magic-gold border border-magic-gold shadow-lg hover:shadow-[0_0_15px_rgba(255,215,0,0.4)]' 
          : 'bg-transparent text-magic-primary border border-magic-primary hover:bg-magic-primary/5'}
      `}
    >
      <span className="relative z-10 flex items-center justify-center gap-2">
        {texto}
      </span>
      {/* Shine effect */}
      {primario && (
        <span className="absolute top-0 -left-[100%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 animate-[button-glimmer_3s_infinite] group-hover:animate-none group-hover:bg-white/10"></span>
      )}
    </a>
  );
};

export default BotaoInterativo;
