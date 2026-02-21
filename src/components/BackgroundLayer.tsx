import { motion, AnimatePresence } from 'framer-motion';
import { useMemo } from 'react';
import { getTheme } from '../styles/moodThemes';

/**
 * Must render inside a `fixed inset-0` parent (BackgroundStage in Session.tsx).
 * We use `absolute` not `fixed` here — Framer Motion transforms on parent elements
 * create stacking contexts that trap `fixed` children, making images invisible.
 */
export default function BackgroundLayer({ mood }: { mood: string }) {
  const theme = useMemo(() => getTheme(mood), [mood]);

  return (
    <>
      <div className="absolute inset-0" style={{ backgroundColor: '#060918', zIndex: 0 }} />

      <AnimatePresence mode="wait">
        <motion.div
          key={`bg-${mood}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
          className="absolute inset-0"
          style={{
            zIndex: 1,
            backgroundImage: `url(${theme.background})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            backgroundColor: '#060918',
          }}
        />
      </AnimatePresence>

      <AnimatePresence mode="wait">
        <motion.div
          key={`overlay-${mood}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: 'easeInOut' }}
          className="absolute inset-0 pointer-events-none"
          style={{ zIndex: 2, background: theme.overlay }}
        />
      </AnimatePresence>

      <AnimatePresence mode="wait">
        <motion.div
          key={`glow-${mood}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: 'easeInOut' }}
          className="absolute inset-0 pointer-events-none"
          style={{
            zIndex: 3,
            background: `radial-gradient(ellipse 70% 50% at 50% 85%, ${theme.glow}22 0%, transparent 65%)`,
          }}
        />
      </AnimatePresence>

      <div
        className="absolute bottom-0 left-0 right-0 h-72 pointer-events-none"
        style={{
          zIndex: 4,
          background: 'linear-gradient(to top, rgba(6,9,24,0.92) 0%, rgba(6,9,24,0.40) 60%, transparent 100%)',
        }}
      />

      <div
        className="absolute top-0 left-0 right-0 h-36 pointer-events-none"
        style={{
          zIndex: 4,
          background: 'linear-gradient(to bottom, rgba(6,9,24,0.70) 0%, transparent 100%)',
        }}
      />
    </>
  );
}