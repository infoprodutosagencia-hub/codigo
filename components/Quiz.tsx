import React, { useState } from 'react';
import { Question } from '../types';
import { QUIZ_QUESTIONS } from '../constants';
import { Check } from 'lucide-react';
import { useAudio } from '../contexts/AudioContext';

interface QuizProps {
  onComplete: (answers: Record<number, string>) => void;
}

const Quiz: React.FC<QuizProps> = ({ onComplete }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  
  const { playSound } = useAudio();

  const question = QUIZ_QUESTIONS[currentIdx];
  const progress = ((currentIdx) / QUIZ_QUESTIONS.length) * 100;

  const handleOptionSelect = (optionId: string) => {
    if (selectedOptionId) return; // Prevent double click
    
    setSelectedOptionId(optionId);
    playSound('select');
    
    // Slight delay for visual feedback
    setTimeout(() => {
      const newAnswers = { ...answers, [question.id]: optionId };
      setAnswers(newAnswers);
      
      if (currentIdx < QUIZ_QUESTIONS.length - 1) {
        playSound('correct');
        setCurrentIdx(prev => prev + 1);
        setSelectedOptionId(null);
      } else {
        playSound('correct');
        onComplete(newAnswers);
      }
    }, 600);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#fff5e6] via-[#ffffff] to-[#fff0f5] p-4 md:p-8">
      
      {/* Progress Bar */}
      <div className="w-full max-w-3xl mx-auto mb-8 md:mb-12">
        <div className="relative w-full h-3 bg-orange-100/50 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-orange-500 to-yellow-400 rounded-full transition-width relative"
            style={{ width: `${((currentIdx + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
          >
             <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent animate-progress-shimmer" />
          </div>
        </div>
        <div className="flex justify-between mt-2 text-sm text-gray-500 font-medium font-body">
          <span>Pregunta <strong className="text-orange-600">{currentIdx + 1}</strong></span>
          <span>de <strong>{QUIZ_QUESTIONS.length}</strong></span>
        </div>
      </div>

      <div className="w-full max-w-2xl mx-auto flex-1 flex flex-col items-center">
        
        {/* Question Image */}
        <div className="relative w-full max-w-[320px] aspect-square mb-8 rounded-3xl overflow-hidden shadow-2xl shadow-orange-500/10">
          <img src={question.imageUrl} alt="Context" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          <div className="absolute bottom-4 right-4 w-16 h-16 bg-white rounded-full flex items-center justify-center text-4xl shadow-lg animate-emoji-float">
            {question.imageEmoji}
          </div>
        </div>

        {/* Badge */}
        <div className="mb-4">
          <span className="px-4 py-2 bg-orange-100 border-2 border-orange-200 rounded-full text-orange-700 font-display font-bold text-sm tracking-widest uppercase">
            {currentIdx + 1}/{QUIZ_QUESTIONS.length}
          </span>
        </div>

        {/* Title */}
        <h2 className="font-display text-2xl md:text-4xl font-extrabold text-gray-800 text-center leading-tight mb-10">
          {question.title}
        </h2>

        {/* Options */}
        <div className="w-full grid gap-4">
          {question.options.map((option) => {
            const isSelected = selectedOptionId === option.id;
            
            return (
              <button
                key={option.id}
                onClick={() => handleOptionSelect(option.id)}
                className={`
                  relative group flex items-center gap-4 p-6 bg-white border-[3px] rounded-2xl text-left transition-all duration-300
                  ${isSelected 
                    ? 'border-orange-500 bg-orange-50 shadow-[0_12px_40px_rgba(249,115,22,0.2)] -translate-y-1' 
                    : 'border-transparent hover:border-orange-300 hover:shadow-lg hover:-translate-y-1'
                  }
                  shadow-sm
                `}
              >
                {/* Check Circle */}
                <div className={`
                  w-8 h-8 shrink-0 flex items-center justify-center rounded-full border-[3px] transition-all duration-300
                  ${isSelected ? 'bg-orange-500 border-orange-600' : 'bg-gray-50 border-gray-300'}
                `}>
                  <Check className={`w-5 h-5 text-white transition-all duration-300 ${isSelected ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`} />
                </div>

                <div className="flex items-center gap-4 flex-1">
                  <span className="text-3xl shrink-0">{option.emoji}</span>
                  <span className="font-body text-lg font-semibold text-gray-800 leading-snug">
                    {option.text}
                  </span>
                </div>

                {/* Glow effect on select */}
                {isSelected && (
                  <div className="absolute inset-0 bg-orange-400/10 rounded-xl pointer-events-none animate-pulse" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Quiz;