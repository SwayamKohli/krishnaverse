import { motion } from "framer-motion";
import KrishnaAvatar from "./KrishnaAvatar";
import TypewriterText from "./TypewriterText";

interface ResponseCardProps {
  response: string;
}

export default function ResponseCard({ response }: ResponseCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
      className="wisdom-text"
    >
      <KrishnaAvatar />
      <div className="text-2xl md:text-3xl leading-relaxed text-white mt-2 px-4">
        <TypewriterText text={response} delay={180} />
      </div>
    </motion.div>
  );
}