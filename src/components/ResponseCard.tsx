import { motion } from 'framer-motion';
import { Wind, Flame, HelpCircle, Sun, Sparkles, Moon, ThumbsUp, ThumbsDown } from 'lucide-react';
import KrishnaAvatar from './KrishnaAvatar';
import TypewriterText from './TypewriterText';
import { getTheme } from '../styles/moodThemes';

const MoodIcons: Record<string, React.ReactNode> = {
  Wind:        <Wind        size={14} />,
  Flame:       <Flame       size={14} />,
  HelpCircle:  <HelpCircle  size={14} />,
  Sun:         <Sun         size={14} />,
  Sparkles:    <Sparkles    size={14} />,
  Moon:        <Moon        size={14} />,
};

interface Props {
  response:    string;
  mood:        string;
  sessionId?:  string;
  onFeedback?: (rating: 1 | -1) => void;
}

export default function ResponseCard({ response, mood, sessionId, onFeedback }: Props) {
  const theme = getTheme(mood);

  return (
    <motion.div
      initial={{ opacity: 0, y: 32, filter: 'blur(8px)' }}
      animate={{ opacity: 1, y: 0,  filter: 'blur(0px)' }}
      exit={{    opacity: 0, y: -16, filter: 'blur(4px)' }}
      transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="w-full max-w-2xl mx-auto"
    >
      {/* Avatar */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1  }}
        transition={{ delay: 0.15, duration: 0.6, ease: 'backOut' }}
        className="flex justify-center mb-5"
      >
        <KrishnaAvatar mood={mood} size="md" />
      </motion.div>

      {/* Main glass card */}
      <div
        className="relative rounded-3xl overflow-hidden"
        style={{
          background:   theme.cardOverlay,
          backdropFilter:         'blur(28px) saturate(1.6)',
          WebkitBackdropFilter:   'blur(28px) saturate(1.6)',
          border:       `1px solid ${theme.borderGlow}`,
          boxShadow:    `0 16px 56px rgba(0,0,0,0.55), 0 0 60px ${theme.accent}18, inset 0 1px 0 rgba(255,255,255,0.08)`,
        }}
      >
        {/* Top accent line */}
        <div
          className="h-px w-full"
          style={{ background: `linear-gradient(90deg, transparent, ${theme.accent}80, transparent)` }}
        />

        {/* Mood badge */}
        <div className="px-7 pt-5 pb-0 flex justify-center">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${theme.badgeClass}`}
          >
            {MoodIcons[theme.icon]}
            {theme.label}
          </span>
        </div>

        {/* Divider */}
        <div className="mx-7 mt-4 divider-gold" />

        {/* Response text */}
        <div className="px-8 py-6">
          <p className="wisdom-text-lg text-center text-white/95 leading-relaxed">
            <TypewriterText text={response} delay={120} />
          </p>
        </div>

        {/* Divider */}
        <div className="mx-7 divider-gold" />

        {/* Footer: feedback + attribution */}
        <div className="px-7 py-4 flex items-center justify-between">
          <p className="text-xs text-white/35 font-cormorant italic">
            — Rooted in the Bhagavad Gita
          </p>

          {onFeedback && (
            <div className="flex items-center gap-2">
              <span className="text-xs text-white/35 mr-1">Resonates?</span>
              <motion.button
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => onFeedback(1)}
                className="p-1.5 rounded-lg text-white/40 hover:text-emerald-400 transition-colors"
              >
                <ThumbsUp size={14} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => onFeedback(-1)}
                className="p-1.5 rounded-lg text-white/40 hover:text-rose-400 transition-colors"
              >
                <ThumbsDown size={14} />
              </motion.button>
            </div>
          )}
        </div>

        {/* Bottom accent line */}
        <div
          className="h-px w-full"
          style={{ background: `linear-gradient(90deg, transparent, ${theme.accent}50, transparent)` }}
        />
      </div>

      {/* Disclaimer */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="text-center text-xs text-white/30 mt-4 font-inter"
      >
        Offered as a lantern on the path. Your inner wisdom remains the truest guide.
      </motion.p>
    </motion.div>
  );
}