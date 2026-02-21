import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music2, VolumeX } from 'lucide-react';
import { getTheme } from '../styles/moodThemes';

const moodMusic: Record<string, string> = {
  calm:       '/assets/music/calm.mp3',
  conflict:   '/assets/music/conflict.mp3',
  joy:        '/assets/music/joy.mp3',
  confusion:  '/assets/music/confusion.mp3',
  clarity:    '/assets/music/clarity.mp3',
  reflection: '/assets/music/reflection.mp3',
};

interface Props { mood: string }

export default function BackgroundMusic({ mood }: Props) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [muted,   setMuted]   = useState(false);
  const [playing, setPlaying] = useState(false);
  const theme = getTheme(mood);

  useEffect(() => {
    // Pause and clean up previous
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = '';
      audioRef.current = null;
    }
    setPlaying(false);
    if (muted) return;

    const audio = new Audio(moodMusic[mood] ?? moodMusic.reflection);
    audio.volume = 0;
    audio.loop   = true; // ← loop forever until mood changes or muted

    audio.play()
      .then(() => {
        setPlaying(true);
        // Fade in volume smoothly over ~2s
        const interval = setInterval(() => {
          if (!audioRef.current) { clearInterval(interval); return; }
          const next = Math.min(audioRef.current.volume + 0.03, 0.45);
          audioRef.current.volume = next;
          if (next >= 0.45) clearInterval(interval);
        }, 80);
      })
      .catch(() => setPlaying(false));

    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.src = '';
      setPlaying(false);
    };
  }, [mood, muted]); // eslint-disable-line react-hooks/exhaustive-deps

  const toggle = () => {
    if (!muted && audioRef.current) {
      // Fade out then pause
      const interval = setInterval(() => {
        if (!audioRef.current) { clearInterval(interval); return; }
        const next = Math.max(audioRef.current.volume - 0.04, 0);
        audioRef.current.volume = next;
        if (next <= 0) {
          audioRef.current.pause();
          setPlaying(false);
          clearInterval(interval);
        }
      }, 60);
    }
    setMuted(m => !m);
  };

  return (
    <motion.button
      onClick={toggle}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
      style={{
        display: 'flex', alignItems: 'center', gap: 8,
        padding: '7px 14px', borderRadius: 12,
        background: 'rgba(6,9,24,0.60)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        border: `1px solid ${muted ? 'rgba(255,255,255,0.10)' : theme.accent + '44'}`,
        color: muted ? 'rgba(255,255,255,0.35)' : theme.accent,
        fontSize: 12, cursor: 'pointer',
        fontFamily: 'Inter, sans-serif',
        transition: 'all 0.3s ease',
      }}
      title={muted ? 'Unmute ambient music' : 'Mute ambient music'}
    >
      <AnimatePresence mode="wait">
        {muted
          ? <motion.span key="off" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><VolumeX size={14} /></motion.span>
          : <motion.span key="on"  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><Music2  size={14} /></motion.span>
        }
      </AnimatePresence>
      <span>{muted ? 'Muted' : playing ? 'Music on' : 'Music'}</span>

      {/* Waveform bars */}
      <AnimatePresence>
        {!muted && playing && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ display: 'flex', alignItems: 'flex-end', gap: 2, height: 14 }}
          >
            {[0.5, 1, 0.65, 0.9, 0.45].map((h, i) => (
              <motion.div
                key={i}
                style={{ width: 2, borderRadius: 2, background: theme.accent, originY: 1 }}
                animate={{ scaleY: [h, 1, h * 0.6, 1, h] }}
                transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.13 }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  );
}