import { motion } from 'framer-motion';
import { getTheme } from '../styles/moodThemes';

interface Props {
  mood?: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function KrishnaAvatar({ mood = 'reflection', size = 'md' }: Props) {
  const theme = getTheme(mood);

  const dim = size === 'sm' ? 44 : size === 'lg' ? 88 : 64;
  const ring = dim + 20;

  return (
    <div className="relative flex items-center justify-center mx-auto" style={{ width: ring, height: ring }}>
      {/* Outer glow ring */}
      <motion.div
        className="absolute inset-0 rounded-full"
        animate={{ opacity: [0.3, 0.7, 0.3], scale: [1, 1.08, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        style={{ background: `radial-gradient(circle, ${theme.accent}40 0%, transparent 70%)` }}
      />

      {/* Middle ring */}
      <div
        className="absolute rounded-full border"
        style={{
          width:  dim + 10,
          height: dim + 10,
          top:    5,
          left:   5,
          borderColor: `${theme.accent}55`,
        }}
      />

      {/* Core avatar circle */}
      <motion.div
        animate={{ scale: [1, 1.04, 1], opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="relative rounded-full flex items-center justify-center glass-gold"
        style={{ width: dim, height: dim, borderColor: `${theme.accent}40` }}
      >
        {/* Peacock Feather SVG */}
        <svg
          width={dim * 0.55}
          height={dim * 0.55}
          viewBox="0 0 40 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Feather quill */}
          <path
            d="M20 44 C20 44 20 24 20 10"
            stroke={theme.accent}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {/* Feather vanes — left */}
          <path
            d="M20 14 C16 12 10 14 8 20 C10 16 16 15 20 18"
            fill={theme.glow}
            fillOpacity="0.5"
          />
          <path
            d="M20 20 C15 17 8 20 6 27 C9 22 15 20 20 24"
            fill={theme.accent}
            fillOpacity="0.45"
          />
          <path
            d="M20 26 C15 23 9 27 8 34 C11 28 16 27 20 30"
            fill={theme.glow}
            fillOpacity="0.35"
          />
          {/* Feather vanes — right */}
          <path
            d="M20 14 C24 12 30 14 32 20 C30 16 24 15 20 18"
            fill={theme.glow}
            fillOpacity="0.5"
          />
          <path
            d="M20 20 C25 17 32 20 34 27 C31 22 25 20 20 24"
            fill={theme.accent}
            fillOpacity="0.45"
          />
          <path
            d="M20 26 C25 23 31 27 32 34 C29 28 24 27 20 30"
            fill={theme.glow}
            fillOpacity="0.35"
          />
          {/* Eye of feather */}
          <circle cx="20" cy="9" r="4" fill={theme.accent} fillOpacity="0.9" />
          <circle cx="20" cy="9" r="2" fill={theme.glow} fillOpacity="0.95" />
          <circle cx="20" cy="9" r="0.9" fill="white" fillOpacity="0.9" />
        </svg>
      </motion.div>
    </div>
  );
}