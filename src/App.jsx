import { useState, useRef } from 'react';
import confetti from 'canvas-confetti';
import ConteinerPrincipal from './components/ConteinerPrincipal';
import HeaderMagico from './components/HeaderMagico';
import EnvelopeInterativo from './components/EnvelopeInterativo';
import CartaDetalhes from './components/CartaDetalhes';
import Footer from './components/Footer';

function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const handleOpenEnvelope = () => {
    setIsOpened(true);
    
    // Magical Star Explosion
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

    const interval = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      // since particles fall down, start a bit higher than random
      confetti({
        ...defaults, particleCount,
        origin: { x: 0.5, y: 0.4 },
        colors: ['#ffd700', '#ffeb73', '#a78bfa', '#ffffff'],
        shapes: ['star', 'circle'],
        scalar: 0.8
      });
    }, 250);
  };

  const handleCloseEnvelope = () => {
    setIsOpened(false);
  };

  const handleStartMusic = () => {
    if (audioRef.current && !isPlaying) {
      audioRef.current.play().catch(e => console.log("Erro ao tocar áudio:", e));
      setIsPlaying(true);
    }
  };

  const handleStopMusic = () => {
    if (audioRef.current && isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  return (
    <ConteinerPrincipal>
      <audio ref={audioRef} src="/assets/musica.mp3" loop />
      
      <HeaderMagico isOpened={isOpened} />
      
      <main className="flex-1 flex justify-center items-center p-4 relative z-10 w-full max-w-6xl mx-auto">
        <div className="relative flex justify-center items-center w-full h-[600px] transition-all duration-1000">
          <EnvelopeInterativo isOpened={isOpened} onOpen={handleOpenEnvelope} onClose={handleCloseEnvelope} onStartMusic={handleStartMusic} />
          <CartaDetalhes isOpened={isOpened} onClose={handleCloseEnvelope} onStopMusic={handleStopMusic} />
        </div>
      </main>

      <Footer />
    </ConteinerPrincipal>
  );
}

export default App;
