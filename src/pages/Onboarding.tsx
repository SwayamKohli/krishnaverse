import { useNavigate } from "react-router-dom";

export default function Onboarding() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen flex items-center justify-center p-6 bg-[#0f0f1b] text-white overflow-hidden">
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-900/20 to-saffron-900/10"></div>
      
      <div className="relative z-10 max-w-xl text-center space-y-6">
        <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 to-saffron-300">
          KrishnaVerse
        </h1>

        <p className="text-lg opacity-90 leading-relaxed">
          A digital sanctuary for emotional clarity and inner peace, inspired by timeless wisdom.
        </p>

        <button
          onClick={() => navigate("/session")}
          className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-saffron-500 rounded-xl text-white font-semibold hover:opacity-90 transition shadow-lg"
        >
          Begin Your Reflection
        </button>
      </div>
    </div>
  );
}