// Components/AudioPlayer.jsx
import React, { useState, useEffect, useRef } from "react";
import '../App.css';

const AudioPlayer = ({ text }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0); // in seconds
  const utteranceRef = useRef(null);
  const synthRef = useRef(window.speechSynthesis);

  // Start TTS
  const handlePlay = () => {
    if (!utteranceRef.current) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1; // normal speed
      utterance.pitch = 1; // normal pitch

      utterance.onend = () => {
        setIsPlaying(false);
        setProgress(0);
      };

      utteranceRef.current = utterance;
      synthRef.current.speak(utterance);
    } else if (synthRef.current.paused) {
      synthRef.current.resume();
    }

    setIsPlaying(true);
  };

  // Pause TTS
  const handlePause = () => {
    synthRef.current.pause();
    setIsPlaying(false);
  };

  // Stop TTS
  const handleStop = () => {
    synthRef.current.cancel();
    utteranceRef.current = null;
    setIsPlaying(false);
    setProgress(0);
  };

  return (
    
    <div className="audio-player">
      <button onClick={handlePlay} disabled={isPlaying}>▶ Play</button>
      <button onClick={handlePause} disabled={!isPlaying}>⏸ Pause</button>
      <button onClick={handleStop}>⏹ Stop</button>
      <div className="audio-progress">
        <span>{progress.toFixed(1)}s</span>
      </div>
    </div>
  );
};

export default AudioPlayer;
