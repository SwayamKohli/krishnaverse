import { getAIGuidance } from './aiService';
import { createSession } from './sessionService';
import type { MoodState } from '../utils/emotionMapper'; 

export interface GuidanceResult {
  aiResponse: string;
  moodState: MoodState;
  sessionId: string;
}

export async function fetchGuidanceAndSaveSession(userMessage: string): Promise<GuidanceResult> {
  const { response: aiResponse, moodState } = await getAIGuidance(userMessage);

  const sessionId = await createSession({
    mood_state: moodState,
    user_message: userMessage,
    ai_response: aiResponse
  });

  if (!sessionId) {
    throw new Error('Failed to create session record');
  }

  return {
    aiResponse,
    moodState,
    sessionId
  };
}