import { motion } from 'framer-motion';
import type { HTMLMotionProps } from 'framer-motion';

interface GlassPanelProps extends HTMLMotionProps<'div'> {
  variant?: 'default' | 'dark' | 'gold';
  glowColor?: string;
  children: React.ReactNode;
  className?: string;
}

export default function GlassPanel({
  variant = 'default',
  glowColor,
  children,
  className = '',
  ...motionProps
}: GlassPanelProps) {
  const base =
    variant === 'dark'
      ? 'glass-dark'
      : variant === 'gold'
        ? 'glass-gold'
        : 'glass';

  const glowStyle = glowColor
    ? { boxShadow: `0 8px 32px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.08), 0 0 60px ${glowColor}22` }
    : undefined;

  return (
    <motion.div
      className={`${base} rounded-2xl relative ${className}`}
      style={glowStyle}
      {...motionProps}
    >
      {children}
    </motion.div>
  );
}