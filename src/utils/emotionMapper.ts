export type MoodState = 'calm' | 'conflict' | 'confusion' | 'clarity' | 'joy' | 'reflection';

const MOOD_STATES = ['calm', 'conflict', 'confusion', 'clarity', 'joy', 'reflection'] as const;

export function mapEmotionToState(input: string): MoodState {
  const text = input.toLowerCase().trim();

  const keywords: Record<MoodState, string[]> = {
    conflict: ['angry', 'frustrated', 'stressed', 'overwhelmed', 'fight', 'argument', 'tense', 'pressure', 'struggle', 'battle', 'war', 'hate', 'rage', 'annoyed', 'irritated'],
    confusion: ['confused', 'lost', 'unsure', 'don’t know', 'unclear', 'mixed', 'doubt', 'question', 'why', 'what should i do', 'stuck', 'clueless', 'bewildered', 'puzzled'],
    calm: ['peaceful', 'calm', 'relaxed', 'okay', 'fine', 'balanced', 'centered', 'quiet', 'still', 'good', 'alright', 'serene', 'tranquil', 'at ease'],
    joy: ['happy', 'joy', 'excited', 'grateful', 'blessed', 'love', 'smile', 'wonderful', 'amazing', 'great', 'delighted', 'cheerful', 'elated', 'content'],
    clarity: ['clear', 'understand', 'know', 'insight', 'realize', 'see now', 'got it', 'solution', 'path', 'direction', 'purpose', 'certain', 'resolved'],
    reflection: ['think', 'ponder', 'wonder', 'contemplate', 'meditate', 'reflect', 'consider', 'meaning', 'life', 'myself', 'past', 'future', 'learn', 'grow']
  };

  for (const state of MOOD_STATES) {
    if (keywords[state].some(word => text.includes(word))) {
      return state;
    }
  }

  return 'reflection';
}