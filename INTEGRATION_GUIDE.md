# KrishnaVerse — Backend Integration Guide (For Frontend)

## How to Call the Guidance Service

1. Import the function:
   ```ts
   import { fetchGuidanceAndSaveSession } from './services/guidanceService';
   ```
2. Call it with the user's message:
   ```ts
   try {
     const result = await fetchGuidanceAndSaveSession(userInput);
     console.log('AI Response:', result.aiResponse);
     console.log('Mood State:', result.moodState); // e.g., 'conflict'
     console.log('Session ID:', result.sessionId); // save this for feedback
   } catch (error) {
     // Handle error (e.g., show "Try again" message)
   }
   ```

3. Use `result.moodState` to trigger background change in UI (e.g., `setVisualTheme(result.moodState)`).

4. (Optional) Later, use `result.sessionId` to send feedback:
   ```ts
   import { updateSessionFeedback } from './services/sessionService';
   await updateSessionFeedback(sessionId, 1); // 1 = 👍, -1 = 👎
   ```

## Important Notes
- This function works **only in browser** (uses `fetch` and environment variables via Vite).
- Ensure `.env` has been filled (you already did this for testing).
- No authentication needed — Supabase is configured for public inserts (with RLS on).
- All responses are **< 80 tokens** and ethically constrained.

You’re good to go!