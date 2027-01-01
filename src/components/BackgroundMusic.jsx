
import { useEffect, useRef, useState } from "react";
import { Music2, VolumeX } from "lucide-react";
import "./BackgroundMusic.css";

export default function BackgroundMusic() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const startMusic = () => {
      const audio = audioRef.current;

      if (!audio || started) return;

      audio.volume = 0.45;

      audio.play()
        .then(() => {
          setPlaying(true);
          setStarted(true);
        })
        .catch((error) => {
          console.log("Music playback needs another tap:", error);
        });
    };

    document.addEventListener("click", startMusic, true);

    return () => {
      document.removeEventListener("click", startMusic, true);
    };
  }, [started]);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        setPlaying(true);
        setStarted(true);
      } catch (error) {
        console.log("Unable to play music:", error);
      }
    } else {
      audio.pause();
      setPlaying(false);
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/music/birthday-song.mp3"
        loop
        preload="auto"
      />

      <button
        className="music-toggle"
        onClick={toggleMusic}
        aria-label={playing ? "Pause music" : "Play music"}
        title={playing ? "Pause music" : "Play music"}
      >
        {playing ? <Music2 size={21} /> : <VolumeX size={21} />}
        <span>{playing ? "Music On" : "Music Off"}</span>
      </button>
    </>
  );
}
