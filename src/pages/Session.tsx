import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, Quote } from 'lucide-react';

import BackgroundMusic  from '../components/BackgroundMusic';
import AmbientParticles from '../components/AmbientParticles';
import MessageInput     from '../components/MessageInput';
import ResponseCard     from '../components/ResponseCard';
import LoadingOracle    from '../components/LoadingOracle';
import KrishnaAvatar    from '../components/KrishnaAvatar';

import { fetchGuidanceAndSaveSession } from '../services/guidanceService';
import { updateSessionFeedback }       from '../services/sessionService';
import { getTheme }                    from '../styles/moodThemes';

const OPENING_VERSES = [
  'You have the right to perform your actions, but you are not entitled to the fruits of your actions.',
  'The soul is neither born nor dies. It is eternal, unchanging, and unaffected by time.',
  'Let right deeds be thy motive, not the fruit which comes from them.',
  'When meditation is mastered, the mind is unwavering like the flame of a lamp in a windless place.',
  'Arise. Awake. The path is long, but the self is the guide.',
];

const moodBgMap: Record<string, string> = {
  calm:       '/assets/backgrounds/calm.jpg',
  conflict:   '/assets/backgrounds/conflict.jpg',
  clarity:    '/assets/backgrounds/clarity.jpg',
  joy:        '/assets/backgrounds/joy.jpg',
  confusion:  '/assets/backgrounds/confusion.png',
  reflection: '/assets/backgrounds/reflection.jpg',
};

export default function Session() {
  const [mood,       setMood]      = useState<string>('reflection');
  const [aiResponse, setAiResponse]= useState<string | null>(null);
  const [sessionId,  setSessionId] = useState<string | null>(null);
  const [isLoading,  setIsLoading] = useState(false);
  const [interacted, setInteracted]= useState(false);
  const [verse] = useState(() =>
    OPENING_VERSES[Math.floor(Math.random() * OPENING_VERSES.length)]
  );

  const theme = getTheme(mood);
  const bgSrc = moodBgMap[mood] ?? moodBgMap.reflection;

  const handleSend = useCallback(async (userMessage: string) => {
    setInteracted(true);
    setIsLoading(true);
    setAiResponse(null);
    setSessionId(null);
    try {
      const { aiResponse: response, moodState, sessionId: sid } =
        await fetchGuidanceAndSaveSession(userMessage);
      setAiResponse(response);
      setMood(moodState);
      setSessionId(sid);
    } catch {
      setAiResponse('Breathe. The path reveals itself in stillness.');
      setMood('calm');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleClear = () => {
    setAiResponse(null);
    setMood('reflection');
    setSessionId(null);
  };

  const handleFeedback = (rating: 1 | -1) => {
    if (sessionId) updateSessionFeedback(sessionId, rating).catch(console.error);
  };

  return (
    <div style={{ minHeight: '100vh', position: 'relative', color: 'white' }}>

      {/* ── BACKGROUND IMAGE (plain img tag — most reliable approach) ── */}
      <AnimatePresence mode="wait">
        <motion.img
          key={bgSrc}
          src={bgSrc}
          alt=""
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
          style={{
            position:        'fixed',
            inset:           0,
            width:           '100vw',
            height:          '100vh',
            objectFit:       'cover',
            objectPosition:  '50% 40%',
            zIndex:          -3,
            display:         'block',
            imageRendering:  'auto',
          }}
        />
      </AnimatePresence>

      {/* ── DARK BASE (prevents white flash before image loads) ── */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: -4,
        backgroundColor: '#060918',
      }} />

      {/* ── MOOD OVERLAY (adaptive darkening per mood) ── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`overlay-${mood}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.0 }}
          style={{
            position: 'fixed', inset: 0, zIndex: -2,
            background: theme.overlay,
            pointerEvents: 'none',
          }}
        />
      </AnimatePresence>

      {/* ── VIGNETTES (always on, protect text readability) ── */}
      <div style={{
        position: 'fixed', bottom: 0, left: 0, right: 0, height: '280px', zIndex: -1,
        background: 'linear-gradient(to top, rgba(6,9,24,0.95) 0%, rgba(6,9,24,0.5) 50%, transparent 100%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, height: '140px', zIndex: -1,
        background: 'linear-gradient(to bottom, rgba(6,9,24,0.75) 0%, transparent 100%)',
        pointerEvents: 'none',
      }} />

      {/* ── PARTICLES ── */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
        <AmbientParticles mood={mood} />
      </div>

      {/* ── TOP BAR ── */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0,
        zIndex: 50,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '16px 32px',
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 32, height: 32, borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: `radial-gradient(circle, ${theme.accent}60, ${theme.accent}20)`,
            border: `1px solid ${theme.accent}55`,
          }}>
            <span style={{ color: theme.accent, fontSize: 12 }}>✦</span>
          </div>
          <span className="font-cinzel" style={{ fontSize: 'clamp(0.78rem, 1vw, 0.95rem)', letterSpacing: '0.15em', color: 'rgba(255,255,255,0.70)' }}>
            KrishnaVerse
          </span>
        </div>

        {/* Right controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
          {interacted && <BackgroundMusic mood={mood} />}
          <AnimatePresence>
            {aiResponse && (
              <motion.button
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleClear}
                style={{
                  display: 'flex', alignItems: 'center', gap: 8,
                  padding: '8px 16px', borderRadius: 12,
                  background: 'rgba(255,255,255,0.13)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  border: '1px solid rgba(255,255,255,0.28)',
                  color: 'rgba(255,255,255,0.90)',
                  fontSize: 12, cursor: 'pointer',
                  fontFamily: 'Inter, sans-serif',
                }}
              >
                <RotateCcw size={13} />
                New reflection
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ── MAIN CONTENT ── */}
      <div style={{
        minHeight: '100vh',
        display: 'flex', flexDirection: 'column',
        paddingTop: 72, position: 'relative', zIndex: 10,
      }}>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '32px 24px' }}>
          <div style={{ width: '100%', maxWidth: 'min(1100px, 95vw)' }}>
            <AnimatePresence mode="wait">

              {/* IDLE */}
              {!aiResponse && !isLoading && (
                <motion.div
                  key="idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.7 }}
                  style={{ display: 'flex', alignItems: 'center', gap: 64, flexWrap: 'wrap', justifyContent: 'center' }}
                >
                  {/* Left panel */}
                  <div style={{ flex: 1, minWidth: 'clamp(260px, 35vw, 400px)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24, textAlign: 'center' }}>
                    <KrishnaAvatar mood={mood} size="lg" />
                    <div>
                      <h1 className="font-cinzel text-gradient-gold" style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.4rem)', letterSpacing: '0.1em', marginBottom: 12 }}>
                        Sacred Guidance
                      </h1>
                      <p className="font-cormorant" style={{ fontSize: 'clamp(1.2rem, 2vw, 1.65rem)', color: 'rgba(255,255,255,0.75)', lineHeight: 1.7 }}>
                        Share what weighs upon your heart.<br />
                        <em>Wisdom will meet you here.</em>
                      </p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div className="animate-glow-pulse" style={{ width: 8, height: 8, borderRadius: '50%', background: theme.accent }} />
                      <span className="font-inter" style={{ fontSize: 'clamp(0.65rem, 0.9vw, 0.8rem)', letterSpacing: '0.15em', textTransform: 'uppercase', color: theme.accent }}>
                        {theme.label} state
                      </span>
                    </div>
                  </div>

                  {/* Verse card */}
                  <div style={{ flex: 1, minWidth: 300, maxWidth: 'clamp(360px, 42vw, 560px)' }}>
                    <div style={{
                      borderRadius: 24, padding: 32, position: 'relative', overflow: 'hidden',
                      background: 'rgba(6,9,24,0.68)',
                      backdropFilter: 'blur(28px)',
                      WebkitBackdropFilter: 'blur(28px)',
                      border: `1px solid ${theme.accent}28`,
                      boxShadow: `0 16px 48px rgba(0,0,0,0.5), 0 0 60px ${theme.accent}12`,
                    }}>
                      <div style={{ position: 'absolute', top: 0, left: 32, right: 32, height: 1, background: `linear-gradient(90deg, transparent, ${theme.accent}70, transparent)` }} />
                      <Quote size={22} style={{ color: theme.accent, opacity: 0.4, marginBottom: 16 }} />
                      <p className="font-cormorant" style={{ fontSize: 'clamp(1.1rem, 1.8vw, 1.45rem)', color: 'rgba(255,255,255,0.82)', lineHeight: 1.75, fontStyle: 'italic', marginBottom: 20 }}>
                        "{verse}"
                      </p>
                      <p className="font-inter" style={{ fontSize: 'clamp(0.65rem, 0.9vw, 0.78rem)', color: 'rgba(255,255,255,0.35)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                        Bhagavad Gita
                      </p>
                      <div style={{ position: 'absolute', bottom: 0, left: 32, right: 32, height: 1, background: `linear-gradient(90deg, transparent, ${theme.accent}40, transparent)` }} />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* LOADING */}
              {isLoading && (
                <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ display: 'flex', justifyContent: 'center' }}>
                  <LoadingOracle mood={mood} />
                </motion.div>
              )}

              {/* RESPONSE */}
              {aiResponse && !isLoading && (
                <motion.div key="response" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ display: 'flex', justifyContent: 'center' }}>
                  <ResponseCard response={aiResponse} mood={mood} sessionId={sessionId ?? undefined} onFeedback={handleFeedback} />
                </motion.div>
              )}

            </AnimatePresence>
          </div>
        </div>

        {/* Input dock */}
        <div style={{
          position: 'sticky', bottom: 0, left: 0, right: 0,
          padding: '16px 24px 24px',
          background: 'linear-gradient(to top, rgba(6,9,24,0.97) 60%, transparent)',
          zIndex: 20,
        }}>
          <div style={{ maxWidth: 640, margin: '0 auto' }}>
            <MessageInput onSend={handleSend} isLoading={isLoading} mood={mood} />
          </div>
        </div>
      </div>
    </div>
  );
}