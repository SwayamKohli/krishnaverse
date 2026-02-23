import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Feather } from 'lucide-react';
import { getTheme } from '../styles/moodThemes';

interface Props {
  onSend:     (message: string) => void;
  isLoading?: boolean;
  mood?:      string;
}

export default function MessageInput({ onSend, isLoading = false, mood = 'reflection' }: Props) {
  const [message,  setMessage]  = useState('');
  const [focused,  setFocused]  = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const theme    = getTheme(mood);

  const handleSubmit = () => {
    const trimmed = message.trim();
    if (!trimmed || isLoading) return;
    onSend(trimmed);
    setMessage('');
    // Reset textarea height
    if (inputRef.current) inputRef.current.style.height = 'auto';
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const autoResize = () => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 140)}px`;
  };

  useEffect(() => { inputRef.current?.focus(); }, []);

  const canSend = message.trim().length > 0 && !isLoading;

  return (
    <div className="w-full">
      {/* Input wrapper */}
      <motion.div
        animate={{
          boxShadow: focused
            ? `0 0 0 1px ${theme.accent}55, 0 0 32px ${theme.accent}20, 0 8px 32px rgba(0,0,0,0.4)`
            : '0 8px 32px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.06)',
        }}
        transition={{ duration: 0.35 }}
        className="relative flex items-end gap-3 rounded-2xl px-5 py-4"
        style={{
          background:             focused ? 'rgba(22,30,65,0.88)' : 'rgba(16,22,50,0.82)',
          backdropFilter:         'blur(24px) saturate(1.5)',
          WebkitBackdropFilter:   'blur(24px) saturate(1.5)',
          border:                 `1px solid ${focused ? theme.accent + '66' : 'rgba(255,255,255,0.16)'}`,
        }}
      >
        {/* Feather icon */}
        <Feather
          size={18}
          className="mb-1 shrink-0 transition-colors duration-300"
          style={{ color: focused ? theme.accent : 'rgba(255,255,255,0.3)' }}
        />

        {/* Textarea */}
        <textarea
          ref={inputRef}
          value={message}
          onChange={e => { setMessage(e.target.value); autoResize(); }}
          onKeyDown={handleKeyDown}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="Share what weighs upon your heart…"
          disabled={isLoading}
          rows={1}
          className="flex-1 bg-transparent resize-none outline-none leading-relaxed font-inter"
          style={{
            minHeight: 28,
            maxHeight: 140,
            color: '#f5f0e8',
            caretColor: theme.accent,
            WebkitTextFillColor: '#f5f0e8',
            fontSize: 'clamp(0.9rem, 1.15vw, 1.05rem)',
          }}
        />
        <style>{`
          textarea::placeholder { color: rgba(255,255,255,0.38); }
          textarea:disabled { opacity: 0.5; }
        `}</style>

        {/* Send button */}
        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              className="shrink-0 flex items-center gap-1.5 mb-0.5"
            >
              {[0, 1, 2].map(i => (
                <motion.div
                  key={i}
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: theme.accent }}
                  animate={{ opacity: [0.2, 1, 0.2], y: [0, -4, 0] }}
                  transition={{ duration: 1, repeat: Infinity, delay: i * 0.18 }}
                />
              ))}
            </motion.div>
          ) : (
            <motion.button
              key="send"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: canSend ? 1 : 0.4, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              whileHover={canSend ? { scale: 1.1 } : {}}
              whileTap={canSend ? { scale: 0.9 } : {}}
              onClick={handleSubmit}
              disabled={!canSend}
              className="shrink-0 w-9 h-9 rounded-xl flex items-center justify-center mb-0.5 transition-colors duration-300"
              style={{
                background:  canSend ? `linear-gradient(135deg, ${theme.accent}, ${theme.glow})` : 'rgba(255,255,255,0.08)',
                boxShadow:   canSend ? `0 0 20px ${theme.accent}40` : 'none',
                cursor:      canSend ? 'pointer' : 'not-allowed',
              }}
            >
              <Send size={15} className="text-white" />
            </motion.button>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Hint */}
      <p className="text-center text-xs text-white/20 mt-2 font-inter">
        Press Enter to send · Shift+Enter for new line
      </p>
    </div>
  );
}