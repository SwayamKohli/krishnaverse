import dotenv from 'dotenv';
dotenv.config();
import { fetchGuidanceAndSaveSession } from './services/guidanceService';

async function test() {
  try {
    console.log('Testing with message: "I feel so overwhelmed with work..."');
    const result = await fetchGuidanceAndSaveSession("I feel so overwhelmed with work...");
    console.log('✅ Success!');
    console.log('AI Response:', result.aiResponse);
    console.log('Mood State:', result.moodState);
    console.log('Session ID:', result.sessionId);
  } catch (error) {
    console.error('❌ Test failed:', error);
  }
}

test();