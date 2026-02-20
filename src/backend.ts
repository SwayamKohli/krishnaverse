import dotenv from 'dotenv';
dotenv.config();
import { fetchGuidanceAndSaveSession } from './services/guidanceService';

async function test() {
  const demoMessages = [
    "I feel overwhelmed with work.",
    "I don't know what decision to take.",
    "I feel lonely these days.",
    "I am scared of failing.",
    "I want clarity in life."
  ];

  for (const message of demoMessages) {
    console.log("\n----------------------------------");
    console.log("User Input:", message);

    const result = await fetchGuidanceAndSaveSession(message);

    console.log("Full Result:", result); // debug safely
  }

  console.log("\n✅ Demo Completed Successfully!");
}

test();