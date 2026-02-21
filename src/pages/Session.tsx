import { useState, useRef } from "react";
import BackgroundLayer from "../components/BackgroundLayer";
import BackgroundMusic from "../components/BackgroundMusic";
import MessageInput from "../components/MessageInput";
import ResponseCard from "../components/ResponseCard";
import { fetchGuidanceAndSaveSession } from "../services/guidanceService";

export default function Session() {
  const [mood, setMood] = useState("reflection");
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const hasInteracted = useRef(false); // 🔑 Track user interaction

  const handleSend = async (userMessage: string) => {
    if (!hasInteracted.current) {
      hasInteracted.current = true;
    }

    setIsLoading(true);
    setAiResponse(null);

    try {
      const { aiResponse: response, moodState } =
        await fetchGuidanceAndSaveSession(userMessage);

      setAiResponse(response);
      setMood(moodState);
    } catch (error) {
      console.error("AI failed:", error);
      setAiResponse("Breathe. The path reveals itself in stillness.");
      setMood("calm");
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setAiResponse(null);
    setMood("reflection");
  };

  return (
    <div className="relative min-h-screen overflow-hidden text-white">
      <BackgroundLayer mood={mood} />

      {/* 🎵 Background Music (only after interaction) */}
      {hasInteracted.current && <BackgroundMusic mood={mood} />}

      {/* ✨ Clear Reflection Button */}
      {aiResponse && (
        <button
          onClick={handleClear}
          className="absolute top-6 right-6 text-sm text-indigo-300 hover:text-indigo-100 transition z-20"
        >
          Clear Reflection
        </button>
      )}

      {/* 🌌 Centered Response Area */}
      <div className="absolute inset-0 flex items-center justify-center p-6">
        {aiResponse ? (
          <div className="text-center max-w-4xl w-full px-4">
            <ResponseCard response={aiResponse} />
          </div>
        ) : (
          <div className="text-center space-y-6 max-w-2xl w-full px-4">
            <div className="w-20 h-20 rounded-full bg-indigo-600/30 flex items-center justify-center mx-auto">
              <span className="text-3xl">🕊️</span>
            </div>
            <p className="text-xl md:text-2xl opacity-80 leading-relaxed">
              Share what weighs upon your heart. Wisdom will meet you here.
            </p>
          </div>
        )}
      </div>

      {/* 💬 Message Input */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 w-full max-w-2xl px-4 pb-4">
        <MessageInput onSend={handleSend} isLoading={isLoading} />
      </div>
    </div>
  );
}