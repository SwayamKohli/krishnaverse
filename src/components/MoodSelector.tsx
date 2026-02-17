export default function MoodSelector({
  setMood,
}: {
  setMood: (mood: string) => void;
}) {
  const moods = [
    "calm",
    "conflict",
    "joy",
    "confusion",
    "clarity",
    "reflection",
  ];

  return (
    <div className="flex flex-wrap gap-4 justify-center">
      {moods.map((m) => (
        <button
          key={m}
          onClick={() => setMood(m)}
          className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-lg hover:bg-white/20 transition"
        >
          {m.charAt(0).toUpperCase() + m.slice(1)}
        </button>
      ))}
    </div>
  );
}
