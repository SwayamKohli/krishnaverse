import { motion } from "framer-motion";
import KrishnaAvatar from "./KrishnaAvatar";

interface ResponseCardProps {
  response: string;
}

export default function ResponseCard({ response }: ResponseCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="bg-white/10 backdrop-blur-md rounded-2xl p-6 max-w-2xl text-center border border-white/20 shadow-xl wisdom-text"
    >
      <KrishnaAvatar />
      <p className="text-xl leading-relaxed text-white">{response}</p>
    </motion.div>
  );
}