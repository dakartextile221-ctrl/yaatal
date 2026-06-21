import { useRef, useState, useEffect } from 'react';
import { 
  Wallet, 
  ArrowLeftRight, 
  Users, 
  CreditCard, 
  BarChart2, 
  Receipt, 
  Smartphone, 
  QrCode,
  ArrowRight
} from 'lucide-react';
import { MOBILE_MODULES } from '../data';

interface ModulesCarouselProps {
  onRegister: () => void;
  onLogin: () => void;
}

export default function ModulesCarousel({ onRegister, onLogin }: ModulesCarouselProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Map icon name to Lucide components
  const getIcon = (name: string) => {
    switch (name) {
      case 'wallet': return <Wallet className="w-9 h-9 text-white" aria-hidden="true" />;
      case 'arrow-left-right': return <ArrowLeftRight className="w-9 h-9 text-white" aria-hidden="true" />;
      case 'users': return <Users className="w-9 h-9 text-white" aria-hidden="true" />;
      case 'credit-card': return <CreditCard className="w-9 h-9 text-white" aria-hidden="true" />;
      case 'bar-chart-2': return <BarChart2 className="w-9 h-9 text-white" aria-hidden="true" />;
      case 'receipt': return <Receipt className="w-9 h-9 text-white" aria-hidden="true" />;
      case 'smartphone': return <Smartphone className="w-9 h-9 text-white" aria-hidden="true" />;
      case 'qr-code': return <QrCode className="w-9 h-9 text-white" aria-hidden="true" />;
      default: return <Wallet className="w-9 h-9 text-white" aria-hidden="true" />;
    }
  };

  const handleScroll = () => {
    if (!scrollContainerRef.current) return;
    const container = scrollContainerRef.current;
    
    // Calcul de l'index actif basé sur la position de défilement horizontal
    const scrollPosition = container.scrollLeft;
    const cardWidth = 300 + 16; // largeur de carte + gap
    const index = Math.round(scrollPosition / cardWidth);

    if (index >= 0 && index < MOBILE_MODULES.length) {
      setActiveIndex(index);
    }
  };

  // Keyboard navigation for carousel accessibility
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!scrollContainerRef.current) return;
      const cardWidth = 316; // card width + gap
      if (e.key === 'ArrowRight') {
        const nextIndex = Math.min(activeIndex + 1, MOBILE_MODULES.length - 1);
        scrollContainerRef.current.scrollTo({
          left: nextIndex * cardWidth,
          behavior: 'smooth'
        });
      } else if (e.key === 'ArrowLeft') {
        const prevIndex = Math.max(activeIndex - 1, 0);
        scrollContainerRef.current.scrollTo({
          left: prevIndex * cardWidth,
          behavior: 'smooth'
        });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex]);

  const scrollToSlide = (index: number) => {
    if (!scrollContainerRef.current) return;
    const cardWidth = 316;
    scrollContainerRef.current.scrollTo({
      left: index * cardWidth,
      behavior: 'smooth'
    });
    setActiveIndex(index);
  };

  return (
    <div className="w-full h-full min-h-[100vh] flex flex-col justify-between py-6 px-4 bg-bg-primary text-white animate-fade-in select-none">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-6">
          <div className="w-7 h-7 rounded-full border border-white flex items-center justify-center font-display text-[10px] tracking-widest text-white">
            YMG
          </div>
          <span className="font-display tracking-[0.15em] text-[11px] text-white uppercase font-light">
            Yaatal Money Group
          </span>
        </div>

        <h2 className="font-display font-normal text-2xl mb-1 text-white">
          Ce que vous pouvez faire
        </h2>
        <p className="font-sans font-light text-text-second text-[13px] tracking-wide">
          8 modules pour tout gérer depuis votre téléphone
        </p>
      </div>

      {/* Horizontal Carousel */}
      <div className="my-auto py-4">
        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="flex gap-4 overflow-x-scroll snap-x snap-mandatory no-scrollbar px-2 py-4 cursor-grab active:cursor-grabbing"
          style={{ scrollbarWidth: 'none', WebkitOverflowScrolling: 'touch' }}
        >
          {MOBILE_MODULES.map((mod, index) => {
            const isActive = index === activeIndex;
            return (
              <div
                key={mod.id}
                className={`flex-none w-[300px] h-[380px] bg-bg-secondary border rounded-2xl flex flex-col justify-between p-6 snap-start transition-all duration-300 ${
                  isActive 
                    ? 'border-white carousel-glow scale-[1.02]' 
                    : 'border-border-custom opacity-60 scale-[0.98]'
                }`}
              >
                {/* Header card: Icon + Number */}
                <div className="flex justify-between items-start">
                  <div className="w-[60px] h-[60px] bg-bg-tertiary border border-neutral-800 rounded-xl flex items-center justify-center transition-colors duration-300">
                    {getIcon(mod.iconName)}
                  </div>
                  <span className="font-mono text-xs text-text-third tracking-[0.15em] font-medium pt-2">
                    {mod.number}
                  </span>
                </div>

                {/* Content card */}
                <div className="flex flex-col gap-3">
                  <h3 className="font-sans font-semibold text-lg tracking-tight text-white uppercase">
                    {mod.title}
                  </h3>
                  <p className="font-sans font-light text-[13px] leading-relaxed text-text-second min-h-[40px] line-clamp-2">
                    {mod.description}
                  </p>
                </div>

                {/* Footer card: Status Indicator */}
                <div className="flex justify-between items-center pt-2">
                  <span className="font-sans font-light text-[10px] text-text-second uppercase tracking-wider">
                    Statut Module
                  </span>
                  <span className="font-sans text-[11px] text-white bg-neutral-900 border border-neutral-800 px-3 py-1 rounded-full font-medium shadow-sm">
                    {mod.status}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Carousel indicators */}
        <div className="flex justify-center gap-2 mt-4" aria-label="Pagination carousel">
          {MOBILE_MODULES.map((_, index) => (
            <button
              key={index}
              onClick={() => scrollToSlide(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === activeIndex ? 'bg-white w-4' : 'bg-[#333333]'
              }`}
              aria-label={`Aller au module ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col gap-4 mt-auto">
        <button
          onClick={onRegister}
          className="w-full bg-white hover:bg-accent-second text-black font-sans font-medium text-sm py-3.5 px-6 rounded-full transition-all duration-300 active:scale-[0.99] select-none text-center"
        >
          Créer mon compte
        </button>

        <button
          onClick={onLogin}
          className="w-full bg-transparent border border-neutral-800 hover:border-white text-text-second hover:text-white font-sans font-normal text-xs py-2 text-center transition-all duration-300 select-none group flex items-center justify-center gap-1.5"
        >
          J'ai déjà un compte. Connexion <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  );
}
