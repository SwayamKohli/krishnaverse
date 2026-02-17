import { useEffect, useRef } from "react";

const moodMusic: Record<string, string> = {
  calm: "/assets/music/calm.mp3",
  conflict: "/assets/music/conflict.mp3",
  joy: "/assets/music/joy.mp3",
  confusion: "/assets/music/confusion.mp4",
  clarity: "/assets/music/clarity.webm",
  reflection: "/assets/music/reflection.webm",
};

export default function BackgroundMusic({ mood }: { mood: string }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }

    const audio = new Audio(moodMusic[mood]);
    audio.volume = 0.5;
    audio.play().catch(() => {
      console.log("Autoplay blocked until user interaction");
    });

    audioRef.current = audio;

    // Stop after 1 minute
    const timer = setTimeout(() => {
      audio.pause();
    }, 60000);

    return () => {
      clearTimeout(timer);
      audio.pause();
    };
  }, [mood]);

  return null;
}
