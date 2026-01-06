import { useRef, useState } from "react";

export default function MusicPlayer() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }

    setIsPlaying(prev => !prev);
  };

  return (
    <div className="music">
      <audio ref={audioRef} loop>
        <source src="/music/birthday.mpeg" type="audio/mpeg" />
      </audio>

      <button onClick={toggleMusic}>
        {isPlaying ? "⏸" : "🎶"}
      </button>
    </div>
  );
}
