import React from 'react';
import ParticleBackground from './ParticleBackground';
import { Search, Shield, Check } from 'lucide-react';
import { useAudio } from '../contexts/AudioContext';

interface HeroProps {
  onStart: () => void;
}

const Hero: React.FC<HeroProps> = ({ onStart }) => {
  const { toggleAudio, isEnabled } = useAudio();

  const handleStart = () => {
    // If audio hasn't been enabled yet, enable it now (interaction required for autoplay)
    if (!isEnabled) {
      toggleAudio();
    }
    onStart();
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-[#fff5e6] via-[#ffffff] to-[#fff0f5] overflow-hidden px-4">
      <ParticleBackground />
      
      {/* Glow Effect */}
      <div className="absolute w-[600px] h-[600px] -top-[200px] left-1/2 -translate-x-1/2 bg-[radial-gradient(circle,rgba(249,115,22,0.15),transparent_70%)] blur-[80px] animate-glow-pulse" />

      <div className="relative z-10 max-w-[800px] text-center w-full">
        
        {/* Avatar */}
        <div className="relative w-[140px] h-[140px] mx-auto mb-8">
          <div className="absolute inset-[-10px] border-[3px] border-orange-400 rounded-full animate-ring-pulse" />
          <div className="absolute inset-[-20px] border-[3px] border-orange-400 rounded-full animate-ring-pulse opacity-20 [animation-delay:1s]" />
          <div className="absolute inset-[-30px] border-[3px] border-orange-400 rounded-full animate-ring-pulse opacity-10 [animation-delay:2s]" />
          
          <img 
            src="https://i.postimg.cc/ZKNmg7bx/Gemini-Generated-Image-iojdn8iojdn8iojd.png" 
            alt="Guía Espiritual" 
            className="w-full h-full rounded-full border-[5px] border-white object-cover shadow-[0_10px_40px_rgba(249,115,22,0.3)]" 
          />
          
          <div className="absolute bottom-[5px] right-[5px] flex items-center gap-1 px-3 py-1 bg-emerald-500 border-[3px] border-white rounded-full text-xs font-bold text-white">
            <span className="w-1.5 h-1.5 bg-white rounded-full animate-status-blink" />
            <span>Online</span>
          </div>
        </div>

        {/* Emoji */}
        <div className="text-6xl mb-6 animate-emoji-float">🧠</div>

        {/* Title */}
        <h1 className="font-display text-4xl md:text-6xl font-black leading-tight text-gray-800 mb-6">
          ¿Estás leyendo la Biblia…<br/>
          <span className="bg-gradient-to-br from-orange-500 via-orange-400 to-yellow-400 bg-clip-text text-transparent animate-gradient-shift block mt-2">
            pero sin el código correcto?
          </span>
        </h1>

        <p className="font-body text-lg md:text-xl text-gray-500 mb-8 max-w-2xl mx-auto">
          Millones de cristianos leen la Palabra todos los días, pero pocos realmente la <strong>comprenden y aplican</strong>.
        </p>

        {/* Callout */}
        <div className="flex items-start gap-4 max-w-xl mx-auto mb-12 p-6 bg-blue-50 border-2 border-blue-200/50 rounded-2xl text-left">
          <div className="shrink-0 p-2 bg-blue-100 rounded-full">
            <Search className="w-6 h-6 text-blue-500" />
          </div>
          <p className="text-gray-700 leading-relaxed">
            Este breve test revela <strong>qué está bloqueando tu comprensión bíblica</strong> y cómo corregirlo.
          </p>
        </div>

        {/* CTA */}
        <button 
          onClick={handleStart}
          className="group relative inline-flex items-center justify-center gap-3 px-10 py-5 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full text-white font-display text-xl font-extrabold uppercase tracking-wide shadow-[0_12px_40px_rgba(249,115,22,0.4)] transition-all hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(249,115,22,0.5)] animate-cta-pulse overflow-hidden"
        >
          <div className="absolute inset-[-100%] bg-gradient-to-r from-transparent via-white/40 to-transparent w-full h-full animate-shimmer-move skew-x-12" />
          <span className="relative z-10">🔍</span>
          <span className="relative z-10">Comenzar el Test Ahora</span>
          <svg className="w-6 h-6 transition-transform group-hover:translate-x-1 relative z-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
            <path d="M5 12h14m-7-7l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        {/* Badges */}
        <div className="flex flex-wrap justify-center gap-6 mt-10 text-gray-500 font-semibold text-sm">
          <div className="flex items-center gap-2">
            <span className="text-xl">⏱</span> Menos de 2 minutos
          </div>
          <div className="flex items-center gap-2">
            <Check className="w-5 h-5 text-emerald-500" /> 100% Gratis
          </div>
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-blue-500" /> Privado y Seguro
          </div>
        </div>

        {/* Social Proof */}
        <div className="flex items-center justify-center gap-3 mt-12">
          <div className="flex -space-x-3">
             {[1,2,3,4].map(i => (
               <img key={i} src={`https://picsum.photos/40/${40+i}`} className="w-10 h-10 rounded-full border-2 border-white" alt="user" />
             ))}
             <div className="w-10 h-10 rounded-full border-2 border-white bg-orange-500 flex items-center justify-center text-white text-xs font-bold">
               +4k
             </div>
          </div>
          <p className="text-sm font-semibold text-gray-500">cristianos ya descubrieron su código</p>
        </div>

      </div>
    </div>
  );
};

export default Hero;