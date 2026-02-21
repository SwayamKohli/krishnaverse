import { useState, useEffect } from "react";
import BackgroundLayer from "../components/BackgroundLayer";
import BackgroundMusic from "../components/BackgroundMusic";
import MessageInput from "../components/MessageInput";
import ResponseCard from "../components/ResponseCard";
import { fetchGuidanceAndSaveSession } from "../services/guidanceService";

export default function Session() {
  const [mood, setMood] = useState("reflection");
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async (userMessage: string) => {
    setIsLoading(true);
    setAiResponse(null); // Clear previous response during loading

    try {
      const { aiResponse: response, moodState } = await fetchGuidanceAndSaveSession(userMessage);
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

  return (
    <div className="relative min-h-screen overflow-hidden text-white">
      <BackgroundLayer mood={mood} />
      {/* <BackgroundMusic mood={mood} /> */}

      {/* Centered Response */}
      <div className="absolute inset-0 flex items-center justify-center p-6">
        {aiResponse ? (
          <ResponseCard response={aiResponse} />
        ) : (
          <div className="text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-indigo-600/30 flex items-center justify-center mx-auto">
              <span className="text-2xl">🕊️</span>
            </div>
            <p className="text-lg opacity-80 max-w-md">
              Share what weighs upon your heart. Wisdom will meet you here.
            </p>
          </div>
        )}
      </div>

      {/* Input at Bottom */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 w-full max-w-2xl px-4 pb-4">
        <MessageInput onSend={handleSend} isLoading={isLoading} />
      </div>
    </div>
  );
}