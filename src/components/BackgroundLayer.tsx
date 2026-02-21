import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

const moodBackgrounds: Record<string, string> = {
  calm: "/assets/backgrounds/calm.jpg",
  conflict: "/assets/backgrounds/conflict.jpg",
  clarity: "/assets/backgrounds/clarity.jpg",
  joy: "/assets/backgrounds/joy.jpg",
  confusion: "/assets/backgrounds/confusion.png",
  reflection: "/assets/backgrounds/reflection.jpg",
};

export default function BackgroundLayer({ mood }: { mood: string }) {
  const [background, setBackground] = useState(moodBackgrounds["reflection"]);

  useEffect(() => {
    const selected = moodBackgrounds[mood] || moodBackgrounds["reflection"];
    const img = new Image();
    img.src = selected;
    img.onload = () => setBackground(selected);
    img.onerror = () => setBackground(moodBackgrounds["reflection"]);
  }, [mood]);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={mood}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1 }}
        // ✅ Critical: Full viewport, top z-index under content
        className="fixed inset-0 w-screen h-screen -z-10"
        style={{ 
          backgroundImage: `url(${background})`,
          backgroundColor: '#0f0f1b',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      />
    </AnimatePresence>
  );
}