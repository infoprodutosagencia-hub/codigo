import React, { useState } from 'react';
import { useAudio } from '../contexts/AudioContext';

const AudioControls: React.FC = () => {
  const { isEnabled, musicVolume, sfxVolume, toggleAudio, setMusicVolume, setSfxVolume } = useAudio();
  const [isPanelVisible, setIsPanelVisible] = useState(false);

  return (
    <div className="audio-controls">
      {/* Toggle Button */}
      <button 
        className={`audio-toggle ${isEnabled ? 'active' : ''}`} 
        onClick={() => {
          toggleAudio();
          if (!isEnabled) setIsPanelVisible(true);
        }}
        onMouseEnter={() => setIsPanelVisible(true)}
        aria-label="Controlar áudio"
      >
        {isEnabled ? (
          <svg className="audio-toggle__icon audio-toggle__icon--on" viewBox="0 0 24 24">
            <path d="M11 5L6 9H2v6h4l5 4V5zM15.54 8.46a5 5 0 010 7.07M19.07 4.93a10 10 0 010 14.14" 
                  stroke="currentColor" 
                  fill="none" 
                  strokeWidth="2" 
                  strokeLinecap="round"/>
          </svg>
        ) : (
          <svg className="audio-toggle__icon audio-toggle__icon--off" viewBox="0 0 24 24">
            <path d="M11 5L6 9H2v6h4l5 4V5zM23 9l-6 6M17 9l6 6" 
                  stroke="currentColor" 
                  fill="none" 
                  strokeWidth="2" 
                  strokeLinecap="round"/>
          </svg>
        )}
      </button>
      
      {/* Control Panel */}
      <div 
        className={`audio-controls__panel ${isEnabled && isPanelVisible ? 'visible' : ''}`} 
        onMouseLeave={() => setIsPanelVisible(false)}
      >
        <div className="audio-control">
          <label className="audio-control__label">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M9 18V5l12-2v13M9 18c0 1.657-1.343 3-3 3s-3-1.343-3-3 1.343-3 3-3 3 1.343 3 3zm12-2c0 1.657-1.343 3-3 3s-3-1.343-3-3 1.343-3 3-3 3 1.343 3 3z" 
                    stroke="currentColor" 
                    strokeWidth="2"/>
            </svg>
            Música
          </label>
          <input 
            type="range" 
            className="audio-control__slider"
            min="0" 
            max="100" 
            value={musicVolume * 100}
            onChange={(e) => setMusicVolume(Number(e.target.value) / 100)}
            aria-label="Volume da música"
          />
          <span className="audio-control__value">{Math.round(musicVolume * 100)}%</span>
        </div>
        
        <div className="audio-control">
          <label className="audio-control__label">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" 
                    stroke="currentColor" 
                    strokeWidth="2"/>
            </svg>
            Efectos
          </label>
          <input 
            type="range" 
            className="audio-control__slider"
            min="0" 
            max="100" 
            value={sfxVolume * 100}
            onChange={(e) => setSfxVolume(Number(e.target.value) / 100)}
            aria-label="Volume dos efeitos"
          />
          <span className="audio-control__value">{Math.round(sfxVolume * 100)}%</span>
        </div>
      </div>
    </div>
  );
};

export default AudioControls;