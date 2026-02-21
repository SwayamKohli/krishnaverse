export type MoodState = 'calm' | 'conflict' | 'confusion' | 'clarity' | 'joy' | 'reflection';

export interface MoodTheme {
  label:          string;
  background:     string;
  /** CSS gradient applied over image for readability */
  overlay:        string;
  /** Additional tint behind text cards */
  cardOverlay:    string;
  /** Primary accent color (hex) */
  accent:         string;
  /** Secondary glow color (hex) */
  glow:           string;
  /** Particle color (rgba) */
  particleColor:  string;
  /** Number of ambient particles */
  particleCount:  number;
  /** Icon name from Lucide (string key) */
  icon:           'Wind' | 'Flame' | 'HelpCircle' | 'Sun' | 'Sparkles' | 'Moon';
  /** Whether background image is light (needs dark overlay) */
  lightBackground: boolean;
  /** Tailwind gradient class for UI accents */
  gradientClass:  string;
  /** Border glow class */
  borderGlow:     string;
  /** Label badge color class */
  badgeClass:     string;
}

export const moodThemes: Record<MoodState, MoodTheme> = {
  calm: {
    label:          'Calm',
    background:     '/assets/backgrounds/calm.jpg',
    overlay:        'linear-gradient(to bottom, rgba(6,9,24,0.10) 0%, rgba(6,9,24,0.38) 100%)',
    cardOverlay:    'rgba(6,30,40,0.65)',
    accent:         '#0d9488',
    glow:           '#0891b2',
    particleColor:  'rgba(103,232,249,0.6)',
    particleCount:  18,
    icon:           'Wind',
    lightBackground: false,
    gradientClass:  'from-teal-500/20 to-cyan-500/20',
    borderGlow:     'rgba(13,148,136,0.4)',
    badgeClass:     'bg-teal-500/20 text-teal-300 border-teal-500/30',
  },
  conflict: {
    label:          'Conflict',
    background:     '/assets/backgrounds/conflict.jpg',
    overlay:        'linear-gradient(to bottom, rgba(10,2,2,0.22) 0%, rgba(20,5,5,0.52) 100%)',
    cardOverlay:    'rgba(20,5,5,0.72)',
    accent:         '#dc2626',
    glow:           '#ef4444',
    particleColor:  'rgba(239,68,68,0.5)',
    particleCount:  22,
    icon:           'Flame',
    lightBackground: true,
    gradientClass:  'from-red-900/30 to-orange-900/20',
    borderGlow:     'rgba(220,38,38,0.4)',
    badgeClass:     'bg-red-900/30 text-red-300 border-red-700/40',
  },
  confusion: {
    label:          'Confusion',
    background:     '/assets/backgrounds/confusion.png',
    overlay:        'linear-gradient(to bottom, rgba(6,9,24,0.25) 0%, rgba(15,10,30,0.55) 100%)',
    cardOverlay:    'rgba(15,10,30,0.75)',
    accent:         '#7c3aed',
    glow:           '#a78bfa',
    particleColor:  'rgba(167,139,250,0.55)',
    particleCount:  20,
    icon:           'HelpCircle',
    lightBackground: true,
    gradientClass:  'from-violet-900/30 to-purple-900/20',
    borderGlow:     'rgba(124,58,237,0.4)',
    badgeClass:     'bg-violet-900/30 text-violet-300 border-violet-700/40',
  },
  clarity: {
    label:          'Clarity',
    background:     '/assets/backgrounds/clarity.jpg',
    overlay:        'linear-gradient(to bottom, rgba(6,9,24,0.08) 0%, rgba(6,9,24,0.35) 100%)',
    cardOverlay:    'rgba(6,20,35,0.62)',
    accent:         '#d4a843',
    glow:           '#f0d080',
    particleColor:  'rgba(240,208,128,0.65)',
    particleCount:  25,
    icon:           'Sun',
    lightBackground: false,
    gradientClass:  'from-amber-500/20 to-yellow-500/15',
    borderGlow:     'rgba(212,168,67,0.45)',
    badgeClass:     'bg-amber-900/30 text-amber-300 border-amber-600/40',
  },
  joy: {
    label:          'Joy',
    background:     '/assets/backgrounds/joy.jpg',
    overlay:        'linear-gradient(to bottom, rgba(6,9,24,0.05) 0%, rgba(6,9,24,0.30) 100%)',
    cardOverlay:    'rgba(6,9,24,0.58)',
    accent:         '#e879a0',
    glow:           '#f9a8d4',
    particleColor:  'rgba(249,168,212,0.65)',
    particleCount:  30,
    icon:           'Sparkles',
    lightBackground: false,
    gradientClass:  'from-pink-500/20 to-rose-500/15',
    borderGlow:     'rgba(232,121,160,0.4)',
    badgeClass:     'bg-pink-900/30 text-pink-300 border-pink-700/40',
  },
  reflection: {
    label:          'Reflection',
    background:     '/assets/backgrounds/reflection.jpg',
    overlay:        'linear-gradient(to bottom, rgba(6,9,24,0.18) 0%, rgba(6,9,24,0.48) 100%)',
    cardOverlay:    'rgba(6,9,24,0.70)',
    accent:         '#818cf8',
    glow:           '#a5b4fc',
    particleColor:  'rgba(165,180,252,0.5)',
    particleCount:  15,
    icon:           'Moon',
    lightBackground: true,
    gradientClass:  'from-indigo-900/30 to-slate-900/20',
    borderGlow:     'rgba(129,140,248,0.35)',
    badgeClass:     'bg-indigo-900/30 text-indigo-300 border-indigo-700/40',
  },
};

/** Returns the active MoodTheme, falling back to 'reflection' */
export function getTheme(mood: string): MoodTheme {
  return moodThemes[mood as MoodState] ?? moodThemes.reflection;
}