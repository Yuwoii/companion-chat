"use client";
import { useRef, useState } from "react";

export function Clip({ id, label }: { id: string; label: string }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  return (
    <div className="clip">
      <button
        aria-label={playing ? "Pause clip" : "Play clip"}
        onClick={() => (playing ? audio.current?.pause() : void audio.current?.play().catch(() => setPlaying(false)))}
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          {playing ? <path d="M5 3h4v14H5zM11 3h4v14h-4z" /> : <path d="M5 3l12 7-12 7z" />}
        </svg>
      </button>
      <div>
        <div className="bar"><div style={{ transform: `scaleX(${progress})` }} /></div>
        <p>{label}</p>
      </div>
      <audio
        ref={audio} src={`/api/media/${id}`} preload="none"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setProgress(e.currentTarget.currentTime / (e.currentTarget.duration || 1))}
      />
    </div>
  );
}
