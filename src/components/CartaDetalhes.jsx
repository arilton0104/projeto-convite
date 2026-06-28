import React from 'react';
import BotaoInterativo from './BotaoInterativo';
import Contador from './Contador';

const CartaDetalhes = ({ isOpened, onClose, onStopMusic }) => {
  return (
    <div className={`absolute left-0 right-0 mx-auto w-[85%] max-w-[340px] md:max-w-md bg-white rounded-2xl shadow-2xl p-5 md:p-8 transition-all duration-1000 origin-bottom ${isOpened ? 'opacity-100 translate-y-[-40px] md:translate-y-[-60px] scale-100 z-30' : 'opacity-0 translate-y-20 scale-50 pointer-events-none z-10'}`}>
      
      {/* Close Button */}
      <button 
        onClick={onClose}
        className="absolute top-4 right-4 text-magic-secondary hover:text-magic-gold transition-colors duration-300 w-8 h-8 flex items-center justify-center rounded-full hover:bg-magic-secondary/10"
        aria-label="Fechar convite"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <div className="text-center w-full z-10 pt-2 md:pt-4">
        <h2 className="font-serif text-2xl md:text-5xl font-bold text-[#1a1c29] mb-4 md:mb-6">
          Mariana faz 6!
        </h2>
        <div className="w-16 h-1 bg-magic-gold mx-auto rounded-full mb-6"></div>
        
        <div className="space-y-3 md:space-y-4 mb-6 md:mb-8 text-gray-700 font-medium">
          <div className="flex items-center justify-center gap-2">
            <span className="text-xl md:text-2xl">📅</span>
            <p className="text-base md:text-lg text-gray-800 tracking-wide">12 de Julho</p>
          </div>
          
          <div className="flex items-center justify-center gap-2">
            <span className="text-xl md:text-2xl">⏰</span>
            <p className="text-base md:text-lg text-gray-800 tracking-wide">15:30</p>
          </div>
          
          <div className="flex items-start justify-center gap-2 mt-2">
            <span className="text-xl md:text-2xl mt-0.5">📍</span>
            <div className="text-left">
              <p className="text-base md:text-lg text-gray-800 font-bold">Loreni rosner 99</p>
              <p className="text-sm md:text-base text-gray-500 font-light">Jardim graciosa</p>
            </div>
          </div>
        </div>
      </div>

      <Contador dataAlvo="2026-07-12T15:30:00" />

      <div className="w-full flex flex-col gap-4 mt-6">
        <BotaoInterativo 
          href="https://wa.me/554187791276?text=Olá!%20Confirmo%20minha%20presença%20no%20aniversário%20da%20Mariana!" 
          texto="Confirmar Presença" 
          primario={true}
          onClick={onStopMusic}
        />
        <BotaoInterativo 
          href="https://www.google.com/maps/search/?api=1&query=Loreni+rosner+99+Jardim+graciosa" 
          texto="Como Chegar" 
          primario={false}
          onClick={onStopMusic}
        />
      </div>

    </div>
  );
};

export default CartaDetalhes;
