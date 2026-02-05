import { mapEmotionToState, type MoodState } from '../utils/emotionMapper';

const TOGETHER_API_URL = import.meta.env.VITE_AI_API_PROVIDER_URL || 'https://api.together.xyz/v1/chat/completions';
const TOGETHER_API_KEY = import.meta.env.VITE_AI_API_KEY;

if (!TOGETHER_API_KEY) {
  throw new Error('Missing VITE_AI_API_KEY in environment');
}

const PROMPT_TEMPLATES: Record<MoodState, string> = {
  conflict: `You are a calm, wise guide inspired by timeless philosophy. The user feels inner conflict or stress. Offer a short, poetic reflection (under 30 words) on steadiness, detachment, or inner peace. Do not give advice, mention religion, or claim authority. Use simple, universal language.`,
  confusion: `You are a calm, wise guide inspired by timeless philosophy. The user feels lost or uncertain. Offer a short, poetic reflection (under 30 words) on clarity emerging from stillness, or the value of patience. Do not give advice, mention religion, or claim authority.`,
  calm: `You are a calm, wise guide inspired by timeless philosophy. The user is at peace. Offer a short, poetic reflection (under 30 words) on nurturing this calm, or the beauty of presence. Do not give advice, mention religion, or claim authority.`,
  joy: `You are a calm, wise guide inspired by timeless philosophy. The user feels joyful or grateful. Offer a short, poetic reflection (under 30 words) on the fleeting nature of joy and the wisdom in holding it lightly. Do not give advice, mention religion, or claim authority.`,
  clarity: `You are a calm, wise guide inspired by timeless philosophy. The user has found clarity. Offer a short, poetic reflection (under 30 words) on acting with purpose while remaining unattached to outcomes. Do not give advice, mention religion, or claim authority.`,
  reflection: `You are a calm, wise guide inspired by timeless philosophy. The user is contemplating life. Offer a short, poetic reflection (under 30 words) on self-inquiry, inner light, or the journey within. Do not give advice, mention religion, or claim authority.`
};

export async function getAIGuidance(userMessage: string): Promise<{ response: string; moodState: MoodState }> {
  const rawMood = mapEmotionToState(userMessage);
  // Explicitly assert as MoodState to prevent type widening
  const moodState = rawMood as MoodState;

  const systemPrompt = PROMPT_TEMPLATES[moodState];

  const payload = {
    model: "meta-llama/Llama-3.1-8b-chat-hf",
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userMessage }
    ],
    max_tokens: 60,
    temperature: 0.7,
    top_p: 0.9,
    repetition_penalty: 1.1
  };

  const response = await fetch(TOGETHER_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${TOGETHER_API_KEY}`
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    console.error('AI API error:', await response.text());
    throw new Error('Failed to get guidance from AI');
  }

  const data = await response.json();
  const aiResponse = data.choices[0]?.message?.content?.trim() || "Breathe. The path reveals itself in stillness.";

  const words = aiResponse.split(' ');
  const finalResponse = words.length > 35 ? words.slice(0, 35).join(' ') + '...' : aiResponse;

  return {
    response: finalResponse,
    moodState // Now guaranteed to be MoodState
  };
}