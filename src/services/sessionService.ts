import { supabase } from '../lib/supabaseClient';

export type MoodState = 'calm' | 'conflict' | 'confusion' | 'clarity' | 'joy' | 'reflection';
export type FeedbackRating = -1 | 0 | 1;

export interface SessionData {
  mood_state: MoodState;
  user_message: string;
  ai_response: string;
  feedback_rating?: FeedbackRating;
}

export async function createSession(sessionData: SessionData) {
  const { data, error } = await supabase
    .from('sessions')
    .insert([
      {
        mood_state: sessionData.mood_state,
        user_message: sessionData.user_message,
        ai_response: sessionData.ai_response,
        feedback_rating: sessionData.feedback_rating ?? 0,
      },
    ])
    .select('id');

  if (error) {
    console.error('Failed to create session:', error);
    throw error;
  }

  return data?.[0]?.id;
}

export async function updateSessionFeedback(sessionId: string, rating: FeedbackRating) {
  const { error } = await supabase
    .from('sessions')
    .update({ feedback_rating: rating })
    .eq('id', sessionId);

  if (error) {
    console.error('Failed to update feedback:', error);
    throw error;
  }
}