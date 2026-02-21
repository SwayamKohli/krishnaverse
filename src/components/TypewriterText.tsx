import { useEffect, useState, useRef } from 'react';

interface Props {
  text:     string;
  delay?:   number; // ms per word
  onDone?:  () => void;
}

export default function TypewriterText({ text, delay = 130, onDone }: Props) {
  const [displayed, setDisplayed] = useState('');
  const [done,      setDone]      = useState(false);
  const indexRef  = useRef(0);
  const timerRef  = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // Reset on new text
    setDisplayed('');
    setDone(false);
    indexRef.current = 0;
    if (timerRef.current) clearTimeout(timerRef.current);

    const words = text.split(' ');

    function step() {
      if (indexRef.current < words.length) {
        const word = words[indexRef.current];
        setDisplayed(prev => (prev ? `${prev} ${word}` : word));
        indexRef.current++;
        timerRef.current = setTimeout(step, delay);
      } else {
        setDone(true);
        onDone?.();
      }
    }

    // Small initial pause before text begins
    timerRef.current = setTimeout(step, 300);

    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [text]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <span>
      {displayed}
      {!done && (
        <span
          className="inline-block w-[2px] h-[1.1em] bg-current align-middle ml-[3px] rounded-sm"
          style={{ animation: 'cursorBlink 0.85s step-end infinite' }}
        />
      )}
      <style>{`
        @keyframes cursorBlink {
          0%,100% { opacity: 1; }
          50%     { opacity: 0; }
        }
      `}</style>
    </span>
  );
}