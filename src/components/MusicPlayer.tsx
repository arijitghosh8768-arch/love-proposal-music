import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import defaultAudio from '../0501.mp4';

interface MusicPlayerProps {
  src?: string;
}

const MusicPlayer: React.FC<MusicPlayerProps> = ({
  src = defaultAudio
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.3);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Create audio element
    const audio = new Audio(src);
    audio.loop = true;
    audio.volume = 0; // Start at 0 for fade in
    audioRef.current = audio;

    const attemptPlay = async () => {
      try {
        await audio.play();
        setIsPlaying(true);
        // Fade in
        let currentVol = 0;
        const fadeInterval = setInterval(() => {
          if (currentVol < 0.3) {
            currentVol += 0.05;
            audio.volume = Math.min(currentVol, 0.3);
          } else {
            clearInterval(fadeInterval);
            setVolume(0.3);
          }
        }, 200);
      } catch (err) {
        console.log("Autoplay prevented. User interaction needed.");
        audio.volume = 0.3;
      }
    };

    attemptPlay();

    return () => {
      audio.pause();
      audio.src = '';
    };
  }, [src]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVol = parseFloat(e.target.value);
    setVolume(newVol);
    if (audioRef.current) {
      audioRef.current.volume = newVol;
    }
    if (newVol > 0 && isMuted) {
      setIsMuted(false);
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      if (isMuted) {
        audioRef.current.volume = volume;
        setIsMuted(false);
      } else {
        audioRef.current.volume = 0;
        setIsMuted(true);
      }
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-white/20 backdrop-blur-md p-3 rounded-full border border-white/30 shadow-[0_8px_32px_rgba(255,107,157,0.3)] transition-all hover:bg-white/30">
      <button
        onClick={togglePlay}
        className="w-10 h-10 flex items-center justify-center rounded-full bg-pink-500/80 text-white hover:bg-pink-500 transition-colors"
      >
        {isPlaying ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" className="ml-1" />}
      </button>

      <div className="flex items-center gap-2 px-2 hidden sm:flex">
        <button onClick={toggleMute} className="text-white hover:text-pink-200 transition-colors">
          {isMuted || volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={isMuted ? 0 : volume}
          onChange={handleVolumeChange}
          className="w-20 accent-pink-500 cursor-pointer"
        />
      </div>
    </div>
  );
};

export default MusicPlayer;
