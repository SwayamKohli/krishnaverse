import { useEffect, useState } from 'react';

interface TypewriterTextProps {
  text: string;
  delay?: number; // ms between words
}

export default function TypewriterText({ text, delay = 150 }: TypewriterTextProps) {
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const words = text.split(' ');

  useEffect(() => {
    if (currentIndex < words.length) {
      const timer = setTimeout(() => {
        setDisplayedText(prev => prev ? `${prev} ${words[currentIndex]}` : words[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, delay);
      return () => clearTimeout(timer);
    }
  }, [currentIndex, delay, words]);

  // If already fully displayed, show all at once (e.g., on re-render)
  if (currentIndex >= words.length && displayedText !== text) {
    return <span>{text}</span>;
  }

  return <span>{displayedText}</span>;
}