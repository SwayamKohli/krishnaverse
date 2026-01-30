export function mapEmotionToState(input: string): 'calm' | 'conflict' | 'confusion' | 'clarity' | 'joy' | 'reflection' {
  const text = input.toLowerCase().trim();

  const keywords: Record<string, string[]> = {
    conflict: ['angry', 'frustrated', 'stressed', 'overwhelmed', 'fight', 'argument', 'tense', 'pressure', 'struggle', 'battle', 'war', 'hate', 'rage', 'annoyed', 'irritated'],
    confusion: ['confused', 'lost', 'unsure', 'don’t know', 'unclear', 'mixed', 'doubt', 'question', 'why', 'what should i do', 'stuck', 'clueless', 'bewildered', 'puzzled'],
    calm: ['peaceful', 'calm', 'relaxed', 'okay', 'fine', 'balanced', 'centered', 'quiet', 'still', 'good', 'alright', 'serene', 'tranquil', 'at ease'],
    joy: ['happy', 'joy', 'excited', 'grateful', 'blessed', 'love', 'smile', 'wonderful', 'amazing', 'great', 'delighted', 'cheerful', 'elated', 'content'],
    clarity: ['clear', 'understand', 'know', 'insight', 'realize', 'see now', 'got it', 'solution', 'path', 'direction', 'purpose', 'certain', 'resolved'],
    reflection: ['think', 'ponder', 'wonder', 'contemplate', 'meditate', 'reflect', 'consider', 'meaning', 'life', 'myself', 'past', 'future', 'learn', 'grow']
  };

  for (const [state, words] of Object.entries(keywords)) {
    if (words.some(word => text.includes(word))) {
      return state as any;
    }
  }

  return 'reflection';
}