import React, { useState } from 'react';
import Hero from './components/Hero';
import Quiz from './components/Quiz';
import Loading from './components/Loading';
import Results from './components/Results';
import ProductPitch from './components/ProductPitch';
import AudioControls from './components/AudioControls';
import { QuizState, Diagnosis } from './types';
import { analyzeQuizProfile } from './services/geminiService';
import { AudioProvider } from './contexts/AudioContext';

const AppContent: React.FC = () => {
  const [gameState, setGameState] = useState<QuizState>('HERO');
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [diagnosis, setDiagnosis] = useState<Diagnosis | null>(null);

  const startQuiz = () => {
    setGameState('QUIZ');
  };

  const handleQuizComplete = async (finalAnswers: Record<number, string>) => {
    setAnswers(finalAnswers);
    setGameState('LOADING');
    
    // Call Gemini API in background while loading animation plays
    try {
      const result = await analyzeQuizProfile(finalAnswers);
      setDiagnosis(result);
    } catch (e) {
      console.error(e);
      // Fallback in case of critical error
      setDiagnosis({
        score: 85,
        insight: "Tu fe es fuerte, pero necesitas un sistema para desbloquear todo tu potencial."
      });
    }
  };

  const handleLoadingComplete = () => {
    setGameState('RESULT');
  };

  const handleDiscover = () => {
    setGameState('PITCH');
  }

  return (
    <main>
      {gameState === 'HERO' && <Hero onStart={startQuiz} />}
      {gameState === 'QUIZ' && <Quiz onComplete={handleQuizComplete} />}
      {gameState === 'LOADING' && <Loading onComplete={handleLoadingComplete} />}
      {gameState === 'RESULT' && <Results diagnosis={diagnosis} onDiscover={handleDiscover} />}
      {gameState === 'PITCH' && <ProductPitch />}
      
      <AudioControls />
    </main>
  );
};

const App: React.FC = () => {
  return (
    <AudioProvider>
      <AppContent />
    </AudioProvider>
  );
};

export default App;