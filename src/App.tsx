import { useState, useRef, useEffect } from "react";

interface Track {
  title: string;
  artist: string;
  src: string;
}

const tracks: Track[] = [
  {
    title: "Ethereal Sunrise",
    artist: "Aurora Waves",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  },
  {
    title: "Dreamscape",
    artist: "Celestial Drift",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  },
  {
    title: "Lost Horizons",
    artist: "Midnight Echoes",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
  },
];

export default function App() {
  const [currentTrack, setCurrentTrack] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play();
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrack]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const playNext = () => {
    setCurrentTrack((prev) => (prev + 1) % tracks.length);
    setIsPlaying(true);
  };

  const playPrev = () => {
    setCurrentTrack((prev) => (prev - 1 + tracks.length) % tracks.length);
    setIsPlaying(true);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🎵 My Spotify Mini</h1>
      <p style={styles.artist}>
        {tracks[currentTrack].title} — {tracks[currentTrack].artist}
      </p>

      <audio ref={audioRef} src={tracks[currentTrack].src}></audio>

      <div style={styles.controls}>
        <button onClick={playPrev}>⏮ Prev</button>
        <button onClick={togglePlay}>{isPlaying ? "⏸ Pause" : "▶ Play"}</button>
        <button onClick={playNext}>⏭ Next</button>
      </div>

      <p style={{ marginTop: 20, color: "#aaa" }}>
        {currentTrack + 1} / {tracks.length}
      </p>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    textAlign: "center",
    background: "linear-gradient(135deg, #222, #111)",
    color: "white",
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: "2rem",
    marginBottom: "1rem",
  },
  artist: {
    fontSize: "1.2rem",
    marginBottom: "1.5rem",
  },
  controls: {
    display: "flex",
    gap: "20px",
  },
};
