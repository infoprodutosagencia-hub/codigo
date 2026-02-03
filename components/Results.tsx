import React, { useEffect, useRef, useState } from 'react';
import { Diagnosis } from '../types';
import { useAudio } from '../contexts/AudioContext';

interface ResultsProps {
  diagnosis: Diagnosis | null;
  onDiscover: () => void;
}

const Results: React.FC<ResultsProps> = ({ diagnosis, onDiscover }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [displayedScore, setDisplayedScore] = useState(0);
  const { playSound } = useAudio();

  // Confetti Logic
  useEffect(() => {
    playSound('complete');

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#f97316', '#fb923c', '#fbbf24', '#fde047', '#10b981'];
    let particles: any[] = [];

    for (let i = 0; i < 150; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        vx: (Math.random() - 0.5) * 8,
        vy: Math.random() * 5 + 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 8 + 4,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 10
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p, index) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.1;
        p.rotation += p.rotationSpeed;
        
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation * Math.PI / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();

        if (p.y > canvas.height) particles.splice(index, 1);
      });
      if (particles.length > 0) requestAnimationFrame(animate);
    };
    animate();
  }, []);

  // Score Animation
  useEffect(() => {
    if (!diagnosis) return;
    let start = 0;
    const end = diagnosis.score;
    const duration = 2000;
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setDisplayedScore(end);
        playSound('correct');
        clearInterval(timer);
      } else {
        setDisplayedScore(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [diagnosis]);

  const handleDiscoverClick = () => {
    playSound('reveal');
    onDiscover();
  };

  if (!diagnosis) return null;

  return (
    <div className="relative min-h-screen bg-[var(--bg-gradient)] overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-0" />
      <div className="result__aurora"></div>

      <div className="relative z-10 max-w-[900px] mx-auto px-4 py-16">
        
        {/* PARTE 1: IMPACTO INICIAL */}
        <div className="text-center mb-16 animate-entry-fade-up pt-10">
          <h1 className="font-display text-4xl md:text-6xl font-black text-[var(--text-primary)] leading-tight">
            <span className="inline-block animate-[icon-pop_0.6s_ease-out]">👉</span> Tu problema no es la fe.
            <br />
            <span className="bg-gradient-to-br from-[var(--orange-500)] to-[var(--yellow-glow)] bg-clip-text text-transparent">Es el método.</span>
          </h1>
        </div>

        {/* PARTE 2: SCORE VISUAL IMPACTANTE */}
        <div className="my-16 animate-entry-zoom-in delay-200">
          <div className="max-w-[700px] mx-auto bg-white border-[3px] border-[var(--orange-200)] rounded-[32px] p-8 md:p-12 shadow-[0_20px_80px_rgba(0,0,0,0.1),0_0_100px_rgba(249,115,22,0.1)] relative overflow-hidden">
            
            <div className="text-center mb-12">
              <div className="relative w-[220px] h-[220px] mx-auto mb-8">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
                  <defs>
                    <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style={{stopColor:'#f97316', stopOpacity:1}} />
                      <stop offset="50%" style={{stopColor:'#fb923c', stopOpacity:1}} />
                      <stop offset="100%" style={{stopColor:'#fbbf24', stopOpacity:1}} />
                    </linearGradient>
                  </defs>
                  <circle cx="100" cy="100" r="85" fill="none" stroke="rgba(249,115,22,0.1)" strokeWidth="16"/>
                  <circle 
                    cx="100" cy="100" r="85" 
                    fill="none" stroke="url(#scoreGradient)" strokeWidth="16" strokeLinecap="round"
                    strokeDasharray="534" strokeDashoffset={534 * (1 - displayedScore / 100)}
                    className="transition-[stroke-dashoffset] duration-[2000ms] ease-[cubic-bezier(0.34,1.56,0.64,1)]"
                  />
                </svg>
                
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-display text-[5rem] font-black leading-none bg-gradient-to-br from-[var(--orange-500)] to-[var(--yellow-glow)] bg-clip-text text-transparent animate-[number-glow_2s_ease-in-out_infinite] filter drop-shadow-md">
                    {displayedScore}<span className="text-[2rem] font-extrabold text-[var(--orange-500)] ml-1">%</span>
                  </span>
                </div>
                
                <div className="absolute inset-[-50px] bg-[radial-gradient(circle,rgba(249,115,22,0.2),transparent_70%)] animate-[score-glow-pulse_3s_ease-in-out_infinite]" />
              </div>
              
              <h3 className="font-display text-lg font-extrabold uppercase tracking-[0.1em] text-[var(--text-primary)]">POTENCIAL DE CRECIMIENTO</h3>
            </div>
            
            <div className="p-8 bg-gradient-to-br from-[var(--orange-50)] to-[rgba(251,191,36,0.05)] border-2 border-[var(--orange-200)] rounded-3xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 flex items-center justify-center bg-gradient-to-br from-[var(--orange-500)] to-[var(--orange-400)] rounded-xl text-white animate-[icon-pulse_2s_ease-in-out_infinite]">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-7 h-7">
                    <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h4 className="font-display text-xl font-extrabold text-[var(--orange-700)]">Análisis de IA:</h4>
              </div>
              <p className="font-body text-lg leading-relaxed text-[var(--text-primary)]">
                {diagnosis.insight || "Tu fe es profunda y genuina, pero necesitas un método estructurado para transformar tu lectura en una conexión espiritual clara y poderosa."}
              </p>
            </div>
            
          </div>
        </div>

        {/* PARTE 3: DIAGNÓSTICO DETALHADO */}
        <div className="my-20 animate-entry-fade-up delay-400">
          <div className="text-center mb-12">
            <div className="text-[4rem] mb-4 animate-[icon-float_3s_ease-in-out_infinite]">📊</div>
            <h3 className="font-display text-3xl font-extrabold text-[var(--text-primary)]">Lo que revelan tus respuestas:</h3>
          </div>
          
          <div className="grid gap-8 max-w-[800px] mx-auto">
            {[
              { 
                emoji: "📍", 
                bg: "bg-[var(--orange-500)]", 
                title: "Lectura sin dirección", 
                text: "Estás leyendo la Palabra sin un mapa claro que conecte cada libro con el plan completo de Dios." 
              },
              { 
                emoji: "🧩", 
                bg: "bg-[var(--yellow-glow)]", 
                title: "Contexto fragmentado", 
                text: "Te falta el contexto histórico y cultural vital que da significado profundo a cada pasaje." 
              },
              { 
                emoji: "⚡", 
                bg: "bg-pink-500", 
                title: "Sin aplicación práctica", 
                text: "No tienes una estructura de aplicación diaria que transforme la lectura en acción espiritual." 
              }
            ].map((item, idx) => (
              <div 
                key={idx} 
                className={`flex gap-8 items-start p-10 bg-white border-[3px] border-transparent rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.06)] transition-all duration-300 hover:translate-x-2 hover:border-[var(--orange-300)] hover:shadow-[0_12px_48px_rgba(249,115,22,0.15)] relative overflow-hidden group animate-entry-fade-up`}
                style={{ animationDelay: `${500 + (idx * 100)}ms` }}
              >
                <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-[var(--orange-500)] to-[var(--yellow-glow)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative w-20 h-20 shrink-0 flex items-center justify-center">
                  <div className={`absolute inset-0 rounded-2xl opacity-15 ${item.bg}`} />
                  <span className="relative z-10 text-[3rem]">{item.emoji}</span>
                </div>
                <div>
                  <h4 className="font-display text-2xl font-extrabold text-[var(--text-primary)] mb-3">{item.title}</h4>
                  <p className="font-body text-lg leading-relaxed text-[var(--text-secondary)]">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* PARTE 4: BREAKTHROUGH MOMENT */}
        <div className="my-20 animate-entry-zoom-in delay-800">
          <div className="max-w-[800px] mx-auto p-12 md:p-16 bg-gradient-to-br from-[var(--yellow-glow)] to-[var(--orange-400)] rounded-[32px] text-center shadow-[0_20px_80px_rgba(249,115,22,0.3)] relative overflow-hidden">
            
            <div className="relative w-[120px] h-[120px] mx-auto mb-8">
              <div className="absolute inset-[-20px] rounded-full animate-[rays-rotate_8s_linear_infinite]" 
                   style={{
                     background: 'conic-gradient(from 0deg, transparent 0deg 60deg, rgba(255,255,255,0.4) 60deg 120deg, transparent 120deg 180deg, rgba(255,255,255,0.4) 180deg 240deg, transparent 240deg 300deg, rgba(255,255,255,0.4) 300deg 360deg)'
                   }}
              />
              <div className="relative w-full h-full bg-white rounded-full flex items-center justify-center text-[5rem] shadow-lg animate-[icon-pop_3s_ease-in-out_infinite]">
                💡
              </div>
            </div>

            <h3 className="font-display text-3xl font-black text-white drop-shadow-md mb-8">La verdad que cambia todo:</h3>

            <div className="relative p-8 my-8">
              <span className="absolute top-[-1rem] left-0 font-serif text-[6rem] font-bold text-white/30 leading-none">"</span>
              <p className="relative z-10 font-body text-2xl leading-relaxed text-white">
                La Biblia no fue escrita para ser confusa.
                <br />
                Fue escrita para ser <strong>comprendida, recordada y vivida</strong>.
              </p>
              <span className="absolute bottom-[-3rem] right-0 font-serif text-[6rem] font-bold text-white/30 leading-none">"</span>
            </div>

            <div className="mt-12">
              <p className="font-body text-xl text-white mb-4 relative inline-block">
                Lo que falta no es <span className="relative inline-block after:content-[''] after:absolute after:top-1/2 after:-left-[5%] after:w-[110%] after:h-[3px] after:bg-white after:-translate-y-1/2 after:-rotate-[5deg]">más esfuerzo</span>.
              </p>
              <p className="font-display text-[2.5rem] font-black text-white m-0">
                Es el <span className="inline-block px-4 py-1 bg-white text-[var(--orange-600)] rounded-xl shadow-[0_8px_32px_rgba(255,255,255,0.5)] animate-[highlight-pulse_2s_ease-in-out_infinite]">código correcto</span>.
              </p>
            </div>
            
          </div>
        </div>

        {/* PARTE 5: TRANSIÇÃO PARA PRODUTO */}
        <div className="text-center mt-20 mb-12 animate-entry-fade-up delay-900">
          <p className="font-body text-2xl font-semibold text-[var(--text-secondary)] mb-12">Por eso fue creado:</p>
          
          <div className="max-w-[700px] mx-auto mb-12">
            <div className="inline-flex items-center gap-3 px-8 py-3 bg-[var(--green-success)] rounded-full text-sm font-extrabold text-white uppercase tracking-wider shadow-[0_8px_24px_rgba(16,185,129,0.4)] mb-8 animate-[badge-float_3s_ease-in-out_infinite]">
              <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2.5" className="w-5 h-5 animate-[sparkle-rotate_4s_linear_infinite]">
                 <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
              NUEVO LANZAMIENTO
            </div>
            
            <h2 className="flex flex-col gap-3 mb-12">
              <span className="font-display text-[3.5rem] md:text-[5rem] font-black leading-none bg-gradient-to-br from-[var(--orange-500)] to-[var(--yellow-glow)] bg-clip-text text-transparent animate-[name-shimmer_3s_ease-in-out_infinite]">
                CÓDIGO DIVINO™
              </span>
              <span className="font-display text-xl md:text-2xl font-semibold text-[var(--text-secondary)]">El Mapa Espiritual de la Biblia</span>
            </h2>

            {/* Product Preview */}
            <div className="relative w-full aspect-[16/10] bg-gray-200 rounded-3xl overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.15),0_0_100px_rgba(249,115,22,0.2)] mb-12">
              <img src="https://i.postimg.cc/2yDdYjbd/CODIGO-DIVINO.png" alt="Código Divino Preview" className="w-full h-full object-cover" />
              <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-[linear-gradient(45deg,transparent_30%,rgba(255,255,255,0.3)_50%,transparent_70%)] animate-[preview-shine_4s_ease-in-out_infinite]" />
            </div>
          </div>
          
          <button 
            onClick={handleDiscoverClick}
            className="group relative inline-flex flex-col items-center gap-3 px-20 py-8 bg-gradient-to-br from-[var(--orange-500)] to-[var(--orange-600)] rounded-full font-display text-2xl font-black text-white uppercase overflow-hidden shadow-[0_16px_60px_rgba(249,115,22,0.4),0_0_100px_rgba(249,115,22,0.2)] animate-[cta-mega-pulse_2s_ease-in-out_infinite] hover:-translate-y-2 hover:scale-105 transition-all duration-300"
          >
            <div className="absolute inset-[-100%] bg-[radial-gradient(circle,rgba(255,255,255,0.3),transparent_60%)] animate-[wave-move_3s_ease-in-out_infinite]" />
            <span className="relative z-10">Descubre Cómo Funciona</span>
            <div className="relative z-10 w-8 h-8 animate-[icon-bounce-down_2s_ease-in-out_infinite]">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-full h-full">
                <path d="M19 9l-7 7-7-7" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </button>
          
          <p className="font-body text-base font-medium text-[var(--text-secondary)] mt-8">
            🔒 Sin compromiso • ⚡ Descubre la solución en 2 minutos
          </p>
        </div>
      </div>
    </div>
  );
};

export default Results;