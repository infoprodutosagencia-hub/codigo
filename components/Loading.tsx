import React, { useEffect, useState } from 'react';

interface LoadingProps {
  onComplete: () => void;
}

const Loading: React.FC<LoadingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 1;
      });
    }, 45); // Approx 4.5 seconds total

    const stepInterval = setInterval(() => {
      setStep(prev => prev + 1);
    }, 1500);

    const completeTimeout = setTimeout(() => {
      onComplete();
    }, 5000);

    return () => {
      clearInterval(progressInterval);
      clearInterval(stepInterval);
      clearTimeout(completeTimeout);
    };
  }, [onComplete]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#fff5e6] via-[#ffffff] to-[#fff0f5] p-8 text-center">
      
      {/* Thinking Avatar */}
      <div className="relative mb-12">
        <img 
          src="https://picsum.photos/150/150?grayscale" 
          alt="AI Analysis" 
          className="w-32 h-32 rounded-full border-4 border-white shadow-xl"
        />
        <div className="absolute -bottom-4 -right-4 bg-white px-4 py-2 rounded-full shadow-lg border-2 border-orange-400 flex gap-1">
          <span className="w-2 h-2 bg-orange-500 rounded-full animate-thinking-bounce [animation-delay:0s]"></span>
          <span className="w-2 h-2 bg-orange-500 rounded-full animate-thinking-bounce [animation-delay:0.2s]"></span>
          <span className="w-2 h-2 bg-orange-500 rounded-full animate-thinking-bounce [animation-delay:0.4s]"></span>
        </div>
      </div>

      <h2 className="font-display text-3xl md:text-4xl font-extrabold text-gray-800 mb-8">
        <span className="inline-block animate-spin mr-3">🧩</span>
        Analizando tu perfil...
      </h2>

      {/* Steps */}
      <div className="w-full max-w-md space-y-4 mb-10">
        {[
          "Identificando cómo lees la Biblia",
          "Analizando qué te está limitando",
          "Preparando tu diagnóstico personalizado"
        ].map((text, idx) => {
          const stepNum = idx + 1;
          const isActive = step === stepNum;
          const isCompleted = step > stepNum;

          return (
            <div 
              key={idx}
              className={`
                flex items-center gap-4 p-4 rounded-2xl transition-all duration-500
                ${isActive ? 'bg-white border-2 border-orange-400 shadow-lg scale-105' : 'bg-transparent border-2 border-transparent opacity-60'}
              `}
            >
              <div className={`
                w-8 h-8 shrink-0 flex items-center justify-center rounded-full font-bold transition-colors
                ${isCompleted ? 'bg-emerald-500 text-white' : (isActive ? 'bg-orange-100 text-orange-600' : 'bg-gray-100 text-gray-400')}
              `}>
                {isCompleted ? '✓' : (isActive ? <span className="animate-step-rotate">⟳</span> : '○')}
              </div>
              <span className="font-body font-semibold text-left text-gray-800">{text}</span>
            </div>
          );
        })}
      </div>

      {/* Bar */}
      <div className="w-full max-w-sm h-2 bg-orange-100 rounded-full overflow-hidden mb-4">
        <div 
          className="h-full bg-gradient-to-r from-orange-500 to-yellow-400 rounded-full transition-all duration-100 ease-linear"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="font-display text-2xl font-black text-orange-600 mb-8">{progress}%</p>

      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-xl max-w-md text-yellow-800 font-semibold text-sm">
        💡 La mayoría de las personas nunca recibe este diagnóstico.
      </div>

    </div>
  );
};

export default Loading;
