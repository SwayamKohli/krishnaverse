import { useState, useEffect } from "react";
import BackgroundLayer from "../components/BackgroundLayer";
import BackgroundMusic from "../components/BackgroundMusic";
import MessageInput from "../components/MessageInput";

export default function Session() {
  const [mood, setMood] = useState("reflection");
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async (message: string) => {
    // We'll integrate your AI here in next step
    console.log("User said:", message);
    setIsLoading(true);
    
    // Simulate AI response for now
    setTimeout(() => {
      setAiResponse("Breathe. The path reveals itself in stillness.");
      setMood("calm");
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="relative min-h-screen overflow-hidden text-white">
      <BackgroundLayer mood={mood} />
      <BackgroundMusic mood={mood} />

      {/* Krishna Response */}
      <div className="absolute inset-0 flex items-center justify-center p-6">
        {aiResponse ? (
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 max-w-2xl text-center">
            <p className="text-xl leading-relaxed">{aiResponse}</p>
          </div>
        ) : (
          <p className="text-lg opacity-70">Speak your thoughts...</p>
        )}
      </div>

      {/* Input at Bottom */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 w-full max-w-2xl px-4">
        <MessageInput 
          onSend={handleSend} 
          isLoading={isLoading}
        />
      </div>
    </div>
  );
}