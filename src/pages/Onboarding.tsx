import { useNavigate } from "react-router-dom";

export default function Onboarding() {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center min-h-screen bg-black text-white p-6">
      <div className="max-w-xl text-center space-y-4">
        <h1 className="text-3xl font-semibold">Welcome to KrishnaVerse</h1>

        <p>
          This platform offers reflective guidance inspired by wisdom traditions.
          It does not provide therapy or religious instruction.
        </p>

        <button
          onClick={() => navigate("/session")}
          className="px-6 py-3 bg-indigo-600 rounded-xl hover:bg-indigo-700 transition"
        >
          Enter
        </button>
      </div>
    </div>
  );
}