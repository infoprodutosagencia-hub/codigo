import React, { createContext, useContext, useEffect, useRef, useState } from 'react';

type SoundType = 'select' | 'correct' | 'complete' | 'reveal';

interface AudioContextType {
  isEnabled: boolean;
  musicVolume: number;
  sfxVolume: number;
  toggleAudio: () => void;
  playMusic: () => void;
  stopMusic: () => void;
  playSound: (type: SoundType) => void;
  setMusicVolume: (val: number) => void;
  setSfxVolume: (val: number) => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (!context) throw new Error('useAudio must be used within an AudioProvider');
  return context;
};

// Royalty-free contemplative ambient track
const BG_MUSIC_URL = "https://cdn.pixabay.com/audio/2022/10/05/audio_68616147d3.mp3";

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isEnabled, setIsEnabled] = useState(false);
  const [musicVolume, setMusicVolState] = useState(0.5);
  const [sfxVolume, setSfxVolState] = useState(0.8);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Initialize Audio Context on user interaction (or mount, though requires interaction to unlock)
  const getAudioContext = () => {
    if (!audioCtxRef.current) {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContext) {
        audioCtxRef.current = new AudioContext();
      }
    }
    return audioCtxRef.current;
  };

  useEffect(() => {
    // Create background music element
    const audio = new Audio(BG_MUSIC_URL);
    audio.loop = true;
    audio.volume = musicVolume;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isEnabled ? musicVolume : 0;
    }
  }, [musicVolume, isEnabled]);

  const toggleAudio = () => {
    if (isEnabled) {
      stopMusic();
      setIsEnabled(false);
    } else {
      setIsEnabled(true);
      // Resume WebAudio context if suspended
      const ctx = getAudioContext();
      if (ctx && ctx.state === 'suspended') {
        ctx.resume();
      }
      playMusic();
    }
  };

  const playMusic = async () => {
    if (!audioRef.current) return;
    
    // Fade in logic
    audioRef.current.volume = 0;
    try {
      await audioRef.current.play();
      
      const fadeSteps = 20;
      const stepTime = 100; // 2 seconds total
      const volStep = musicVolume / fadeSteps;
      let currentStep = 0;

      const interval = setInterval(() => {
        if (!audioRef.current || !isEnabled) {
          clearInterval(interval);
          return;
        }
        currentStep++;
        const newVol = Math.min(volStep * currentStep, musicVolume);
        audioRef.current.volume = newVol;
        
        if (currentStep >= fadeSteps) clearInterval(interval);
      }, stepTime);

    } catch (e) {
      console.warn("Autoplay blocked or music failed", e);
    }
  };

  const stopMusic = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  const playSound = (type: SoundType) => {
    if (!isEnabled) return;
    
    const ctx = getAudioContext();
    if (!ctx) return;

    const createTone = (freq: number, duration: number, type: OscillatorType = 'sine', startTime = 0) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime + startTime);
      
      gain.gain.setValueAtTime(sfxVolume * 0.3, ctx.currentTime + startTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + startTime + duration);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start(ctx.currentTime + startTime);
      osc.stop(ctx.currentTime + startTime + duration);
    };

    switch (type) {
      case 'select':
        // Soft bell/harp pluck
        createTone(880, 0.3, 'sine'); // A5
        createTone(1760, 0.1, 'sine', 0.05); // Overtone
        break;
      case 'correct':
        // Positive chime (Major 3rd)
        createTone(523.25, 0.4, 'sine', 0); // C5
        createTone(659.25, 0.4, 'sine', 0.1); // E5
        break;
      case 'reveal':
        // Mystical slide
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.setValueAtTime(200, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.5);
        gain.gain.setValueAtTime(sfxVolume * 0.2, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.5);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.5);
        break;
      case 'complete':
        // Celebration chord (C Major Arpeggio)
        [523.25, 659.25, 783.99, 1046.50].forEach((freq, i) => {
           createTone(freq, 0.6, 'triangle', i * 0.1);
        });
        break;
    }
  };

  const setMusicVolume = (val: number) => {
    setMusicVolState(val);
  };

  const setSfxVolume = (val: number) => {
    setSfxVolState(val);
  };

  return (
    <AudioContext.Provider value={{
      isEnabled,
      musicVolume,
      sfxVolume,
      toggleAudio,
      playMusic,
      stopMusic,
      playSound,
      setMusicVolume,
      setSfxVolume
    }}>
      {children}
    </AudioContext.Provider>
  );
};