import React, { useState, useEffect } from 'react';

const Contador = ({ dataAlvo }) => {
  const [tempoRestante, setTempoRestante] = useState({ dias: 0, horas: 0, minutos: 0, segundos: 0 });

  useEffect(() => {
    const calcularTempo = () => {
      const diferenca = new Date(dataAlvo) - new Date();
      if (diferenca > 0) {
        setTempoRestante({
          dias: Math.floor(diferenca / (1000 * 60 * 60 * 24)),
          horas: Math.floor((diferenca / (1000 * 60 * 60)) % 24),
          minutos: Math.floor((diferenca / 1000 / 60) % 60),
          segundos: Math.floor((diferenca / 1000) % 60),
        });
      }
    };
    
    calcularTempo();
    const interval = setInterval(calcularTempo, 1000);
    return () => clearInterval(interval);
  }, [dataAlvo]);

  return (
    <div className="flex justify-center gap-1.5 md:gap-4 my-4 md:my-6">
      <div className="flex flex-col items-center">
        <div className="bg-[#1a1c29] text-magic-gold text-xl md:text-3xl font-bold rounded-lg w-14 h-14 md:w-20 md:h-20 flex items-center justify-center shadow-lg border border-magic-gold/20">
          {tempoRestante.dias.toString().padStart(2, '0')}
        </div>
        <span className="text-[10px] md:text-xs text-gray-600 mt-1 font-bold tracking-wider">DIAS</span>
      </div>
      
      <div className="flex flex-col items-center">
        <div className="bg-[#1a1c29] text-magic-gold text-xl md:text-3xl font-bold rounded-lg w-14 h-14 md:w-20 md:h-20 flex items-center justify-center shadow-lg border border-magic-gold/20">
          {tempoRestante.horas.toString().padStart(2, '0')}
        </div>
        <span className="text-[10px] md:text-xs text-gray-600 mt-1 font-bold tracking-wider">HORAS</span>
      </div>
      
      <div className="flex flex-col items-center">
        <div className="bg-[#1a1c29] text-magic-gold text-xl md:text-3xl font-bold rounded-lg w-14 h-14 md:w-20 md:h-20 flex items-center justify-center shadow-lg border border-magic-gold/20">
          {tempoRestante.minutos.toString().padStart(2, '0')}
        </div>
        <span className="text-[10px] md:text-xs text-gray-600 mt-1 font-bold tracking-wider">MINUTOS</span>
      </div>
      
      <div className="flex flex-col items-center">
        <div className="bg-[#1a1c29] text-magic-gold text-xl md:text-3xl font-bold rounded-lg w-14 h-14 md:w-20 md:h-20 flex items-center justify-center shadow-lg border border-magic-gold/20">
          {tempoRestante.segundos.toString().padStart(2, '0')}
        </div>
        <span className="text-[10px] md:text-xs text-gray-600 mt-1 font-bold tracking-wider">SEGUNDOS</span>
      </div>
    </div>
  );
};

export default Contador;
