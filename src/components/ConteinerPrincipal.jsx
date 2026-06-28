import React from 'react';

const ConteinerPrincipal = ({ children }) => {
  return (
    <div className="relative min-h-screen flex flex-col overflow-hidden bg-[#151020]">
      {/* Fundo borrado escuro para preencher vazios de forma elegante */}
      <div className="absolute inset-0 bg-mariana-bg bg-cover bg-center blur-2xl opacity-30 scale-125 z-0"></div>

      {/* Imagem responsiva: 100% da largura no topo (mobile) ou cobrindo tudo no PC */}
      <div className="absolute inset-0 bg-mariana-bg bg-[length:100%_auto] bg-top md:bg-cover md:bg-center bg-no-repeat z-0 w-full max-w-[2000px] mx-auto pt-4 md:pt-0"></div>

      {/* Gradiente escuro para mesclar a borda inferior da imagem com o fundo suavemente */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#151020]/80 to-[#151020] z-0 pointer-events-none md:via-transparent md:to-[#151020]/60"></div>
      
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute w-1.5 h-1.5 bg-magic-gold rounded-full shadow-[0_0_15px_rgba(255,215,0,0.6)] animate-float top-[20%] left-[15%]"></div>
        <div className="absolute w-2 h-2 bg-magic-gold rounded-full shadow-[0_0_15px_rgba(255,215,0,0.6)] animate-float top-[60%] left-[80%] [animation-delay:1s]"></div>
        <div className="absolute w-1 h-1 bg-white rounded-full shadow-[0_0_15px_rgba(255,255,255,0.8)] animate-sparkle top-[80%] left-[30%] [animation-delay:2s]"></div>
        <div className="absolute w-2 h-2 bg-purple-400 rounded-full shadow-[0_0_20px_rgba(167,139,250,0.8)] animate-float top-[40%] left-[60%] [animation-delay:0.5s]"></div>
      </div>
      
      <div className="relative z-10 flex flex-col min-h-screen w-full">
        {children}
      </div>
    </div>
  );
};

export default ConteinerPrincipal;
