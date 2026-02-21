import { motion } from 'framer-motion';
import { getTheme } from '../styles/moodThemes';

const PHRASES = [
  'The river turns inward before it meets the sea…',
  'In the space between breath, wisdom gathers…',
  'Still the mind. The answer is already here…',
  'As the flame steadies in still air, clarity comes…',
  'The lotus rises without asking how…',
];

interface Props { mood: string }

export default function LoadingOracle({ mood }: Props) {
  const theme  = getTheme(mood);
  const phrase = PHRASES[Math.floor(Math.random() * PHRASES.length)];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1,  scale: 1    }}
      exit={{    opacity: 0,  scale: 0.96 }}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center justify-center gap-6 py-8"
    >
      {/* Ripple rings */}
      <div className="relative flex items-center justify-center" style={{ width: 80, height: 80 }}>
        {[0, 1, 2].map(i => (
          <motion.div
            key={i}
            className="absolute rounded-full border"
            style={{ borderColor: `${theme.accent}60` }}
            animate={{
              width:   [20, 80],
              height:  [20, 80],
              opacity: [0.9, 0],
            }}
            transition={{
              duration: 2,
              repeat:   Infinity,
              delay:    i * 0.65,
              ease:     'easeOut',
            }}
          />
        ))}

        {/* Center lotus dot */}
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-5 h-5 rounded-full"
          style={{ background: `radial-gradient(circle, ${theme.glow}, ${theme.accent})` }}
        />
      </div>

      {/* Phrase */}
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="font-cormorant text-center italic text-lg leading-relaxed max-w-xs"
        style={{ color: `${theme.glow}dd` }}
      >
        {phrase}
      </motion.p>

      {/* Dots */}
      <div className="flex gap-2">
        {[0, 1, 2].map(i => (
          <motion.div
            key={i}
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: theme.accent }}
            animate={{ opacity: [0.2, 1, 0.2], y: [0, -4, 0] }}
            transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2, ease: 'easeInOut' }}
          />
        ))}
      </div>
    </motion.div>
  );
}