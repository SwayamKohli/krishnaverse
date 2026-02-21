import { mapEmotionToState, type MoodState } from '../utils/emotionMapper';

/**
 * Load Groq API key safely
 */
function getEnv() {
  const apiKey = import.meta.env.VITE_GROQ_API_KEY;

  if (!apiKey) {
    throw new Error('Missing VITE_GROQ_API_KEY in environment');
  }

  return { apiKey };
}

const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";

const PROMPT_TEMPLATES: Record<MoodState, string> = {
  conflict: `You are a calm, wise guide inspired by timeless philosophy. The user feels inner conflict or stress. Offer a short, poetic reflection (under 30 words) on steadiness, detachment, or inner peace. Do not give advice, mention religion, or claim authority.`,

  confusion: `You are a calm, wise guide inspired by timeless philosophy. The user feels lost or uncertain. Offer a short, poetic reflection (under 30 words) on clarity emerging from stillness or patience. Do not give advice, mention religion, or claim authority.`,

  calm: `You are a calm, wise guide inspired by timeless philosophy. The user is at peace. Offer a short poetic reflection (under 30 words) on nurturing this calm. Do not give advice.`,

  joy: `You are a calm, wise guide inspired by timeless philosophy. The user feels joyful. Offer a short poetic reflection (under 30 words) on holding joy lightly.`,

  clarity: `You are a calm, wise guide inspired by timeless philosophy. The user has found clarity. Offer a short poetic reflection (under 30 words) on purposeful action without attachment.`,

  reflection: `You are a calm, wise guide inspired by timeless philosophy. The user is contemplating life. Offer a short poetic reflection (under 30 words) on inner inquiry.`
};

export async function getAIGuidance(
  userMessage: string
): Promise<{ response: string; moodState: MoodState }> {

  const { apiKey } = getEnv();

  const rawMood = mapEmotionToState(userMessage);
  const moodState = rawMood as MoodState;

  const systemPrompt = PROMPT_TEMPLATES[moodState];

  const payload = {
    model: "llama-3.3-70b-versatile",
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userMessage }
    ],
    temperature: 0.7,
    max_tokens: 80
  };

  const response = await fetch(GROQ_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error("Groq API error:", errorText);
    throw new Error("Failed to get guidance from Groq AI");
  }

  const data = await response.json();

  const aiResponse =
    data.choices?.[0]?.message?.content?.trim() ||
    "Stillness reveals what struggle hides.";

  return {
    response: aiResponse,
    moodState
  };
}