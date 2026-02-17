import { useState } from "react";
import BackgroundLayer from "../components/BackgroundLayer";
import MoodSelector from "../components/MoodSelector";
import BackgroundMusic from "../components/BackgroundMusic";


export default function Home() {
  const [mood, setMood] = useState("calm");

  return (
    <div className="relative min-h-screen overflow-hidden text-white">
      <BackgroundLayer mood={mood} />
      <BackgroundMusic mood={mood} />

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen gap-6">
        <h1 className="text-4xl font-semibold">KrishnaVerse</h1>

        <MoodSelector setMood={setMood} />

      </div>
    </div>
  );
}
