import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Feather, ArrowRight, Wind, Flame, Sun, Sparkles, Moon, HelpCircle } from 'lucide-react';

const MOODS = [
  { key: 'calm',       label: 'Calm',       icon: Wind,       color: '#0d9488' },
  { key: 'conflict',   label: 'Conflict',   icon: Flame,      color: '#dc2626' },
  { key: 'clarity',   label: 'Clarity',    icon: Sun,        color: '#d4a843' },
  { key: 'joy',        label: 'Joy',        icon: Sparkles,   color: '#e879a0' },
  { key: 'reflection', label: 'Reflection', icon: Moon,       color: '#818cf8' },
  { key: 'confusion',  label: 'Confusion',  icon: HelpCircle, color: '#7c3aed' },
];

const STAGGER = 0.1;

export default function Onboarding() {
  const navigate = useNavigate();
  const [hoveredMood, setHoveredMood] = useState<string | null>(null);
  const [ready,       setReady]       = useState(false);

  // Trigger entrance sequence
  useEffect(() => { const t = setTimeout(() => setReady(true), 100); return () => clearTimeout(t); }, []);

  const activeMood = MOODS.find(m => m.key === hoveredMood);
  const glowColor  = activeMood?.color ?? '#d4a843';

  return (
    <div
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: 'radial-gradient(ellipse 120% 100% at 50% 0%, #0d1235 0%, #060918 60%, #060918 100%)' }}
    >
      {/* ── Animated background orbs ── */}
      <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 1 }}>
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -20, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute rounded-full"
          style={{
            width: 600, height: 600,
            top: '-20%', left: '-15%',
            background: 'radial-gradient(circle, rgba(8,145,178,0.12) 0%, transparent 65%)',
          }}
        />
        <motion.div
          animate={{ x: [0, -25, 0], y: [0, 20, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
          className="absolute rounded-full"
          style={{
            width: 700, height: 700,
            bottom: '-25%', right: '-20%',
            background: 'radial-gradient(circle, rgba(212,168,67,0.10) 0%, transparent 65%)',
          }}
        />
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute rounded-full"
          style={{
            width: 400, height: 400,
            top: '40%', left: '40%',
            transform: 'translate(-50%, -50%)',
            background: `radial-gradient(circle, ${glowColor}14 0%, transparent 70%)`,
          }}
        />
      </div>

      {/* ── Noise grain ── */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          zIndex: 2,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* ── Main content ── */}
      <div className="relative w-full max-w-5xl mx-auto" style={{ zIndex: 10, display: "flex", flexDirection: "column", alignItems: "center", gap: 32, padding: "64px 24px 48px" }}>

        {/* Logo mark */}
        <motion.div
          initial={{ opacity: 0, y: -24, scale: 0.8 }}
          animate={ready ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
          className="flex flex-col items-center gap-4"
        >
          {/* Feather icon with glow */}
          <div className="relative">
            <div
              className="absolute inset-0 rounded-full blur-2xl opacity-60"
              style={{ background: `radial-gradient(circle, ${glowColor}50, transparent)`, transform: 'scale(1.8)' }}
            />
            <motion.div
              animate={{ y: [0, -8, 0], rotate: [0, 3, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              className="relative"
            >
              <Feather size={48} style={{ color: glowColor, filter: `drop-shadow(0 0 16px ${glowColor}80)` }} />
            </motion.div>
          </div>

          {/* Title */}
          <div className="text-center space-y-2">
            <motion.h1
              className="font-cinzel text-4xl lg:text-6xl tracking-widest"
              style={{ color: '#f0ede8' }}
            >
              Krishna<span className="shimmer-text">Verse</span>
            </motion.h1>
            <div
              className="h-px w-48 mx-auto"
              style={{ background: `linear-gradient(90deg, transparent, ${glowColor}80, transparent)` }}
            />
          </div>
        </motion.div>

        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="text-center max-w-xl space-y-4"
        >
          <p className="font-cormorant text-2xl lg:text-3xl text-white/80 leading-relaxed italic">
            An emotion-aware sanctuary for reflective well-being,<br />
            <span style={{ color: glowColor }}>inspired by timeless wisdom.</span>
          </p>
          <p className="font-inter text-sm text-white/40 tracking-wide max-w-sm mx-auto leading-relaxed">
            Share your state of mind. Receive guidance rooted in the philosophy of the Bhagavad Gita.
          </p>
        </motion.div>

        {/* Mood chips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 16, maxWidth: 640, margin: '0 auto', padding: '0 16px' }}
        >
          {MOODS.map((mood, i) => {
            const Icon    = mood.icon;
            const active  = hoveredMood === mood.key;
            return (
              <motion.div
                key={mood.key}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + i * STAGGER, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
                whileHover={{ scale: 1.08, y: -3 }}
                whileTap={{ scale: 0.95 }}
                onHoverStart={() => setHoveredMood(mood.key)}
                onHoverEnd={() => setHoveredMood(null)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  padding: '12px 24px', borderRadius: 999, cursor: 'pointer',
                  minWidth: 120, justifyContent: 'center',
                  background:           active ? `${mood.color}25` : 'rgba(255,255,255,0.06)',
                  backdropFilter:       'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                  border:               `1px solid ${active ? mood.color + '60' : 'rgba(255,255,255,0.12)'}`,
                  boxShadow:            active ? `0 0 28px ${mood.color}35` : 'none',
                  color:                active ? mood.color : 'rgba(255,255,255,0.58)',
                  transition: 'all 0.3s ease',
                }}
              >
                <Icon size={15} />
                <span style={{ fontSize: 14, fontFamily: 'Inter, sans-serif', fontWeight: 400 }}>{mood.label}</span>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.9 }}
          animate={ready ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.9 }}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}
        >
          <motion.button
            onClick={() => navigate('/session')}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="group"
            style={{
              position: 'relative',
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '18px 48px', borderRadius: 18,
              background: `linear-gradient(135deg, ${glowColor}cc, ${glowColor}88)`,
              boxShadow:  `0 0 48px ${glowColor}45, 0 8px 32px rgba(0,0,0,0.4)`,
              border:     `1px solid ${glowColor}60`,
              color: 'white', fontSize: 16, fontWeight: 500,
              fontFamily: 'Inter, sans-serif',
              cursor: 'pointer', overflow: 'hidden',
            }}
          >
            <Feather size={19} />
            <span>Begin Your Reflection</span>
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowRight size={19} />
            </motion.span>
          </motion.button>

          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.28)', fontFamily: 'Inter, sans-serif', maxWidth: 340, textAlign: 'center', lineHeight: 1.7 }}>
            Ancient wisdom, offered through a modern lens. Reflect deeply, seek support when the heart calls for it.
          </p>
        </motion.div>

        {/* Footer verse */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : {}}
          transition={{ duration: 1.2, delay: 1.3 }}
          className="font-cormorant text-sm italic text-white/25 text-center max-w-sm"
        >
          "The wise see action in the midst of inaction, and inaction in the midst of action."
        </motion.p>
      </div>
    </div>
  );
}