import { motion, AnimatePresence } from "framer-motion";

const moodBackgrounds: Record<string, string> = {
  calm: "/assets/backgrounds/calm.jpg",
  conflict: "/assets/backgrounds/conflict.jpg",
  clarity: "/assets/backgrounds/clarity.avif",
  joy: "/assets/backgrounds/joy.jpg",
  confusion: "/assets/backgrounds/confusion.png",
  reflection: "/assets/backgrounds/reflection.jpg",
};

export default function BackgroundLayer({ mood }: { mood: string }) {
  const background = moodBackgrounds[mood] || moodBackgrounds["calm"];

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={mood}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1 }}
        className="fixed inset-0 -z-10 bg-cover bg-center"
        style={{ 
          backgroundImage: `url(${background})`,
          backgroundColor: '#0f0f1b' 
        }}
      />
    </AnimatePresence>
  );
}