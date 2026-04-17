import { createClientRecord } from "./clients";
import { createInteraction } from "./interactions";
import { writeMemory } from "./hindsight";

/**
 * Seeds a new user with a realistic first client and interaction history.
 */
export async function seedNewUser(userId: string) {
  // 1. Create Example Client
  const client = await createClientRecord(userId, "Project Phoenix", "Metropolis Inc", "artemis@metropolis.com", "Product Design");
  
  if (!client) return;

  const exampleInteractions = [
    {
      raw: "Initial briefing. Artemis prefers a 'Swiss International' aesthetic. High contrast, bold type.",
      topic: "Design",
      pref: "Swiss International aesthetic",
      sent: 0.9,
    },
    {
      raw: "Mentioned a hard deadline for the prototype by November 15th.",
      topic: "Timeline",
      deadline: "2026-11-15",
      sent: 0.5,
    },
    {
      raw: "Budget review. They are looking to stay under $50k for Phase 1.",
      topic: "Budget",
      pref: "Under $50k for Phase 1",
      sent: 0.7,
    }
  ];

  // 2. Insert into Supabase + Hindsight
  for (const item of exampleInteractions) {
    const interaction = await createInteraction(userId, {
      client_id: client.id,
      raw_note: item.raw,
      topic: item.topic,
      preference: item.pref,
      deadline: item.deadline || null,
      sentiment: item.sent,
      confidence: 1.0,
      source_label: "onboarding"
    });

    if (interaction) {
      await writeMemory({
        user_id: userId,
        client_id: client.id,
        topic: item.topic,
        preference: item.pref || "",
        deadline: item.deadline || null,
        raw_note: item.raw,
        sentiment: item.sent,
        timestamp: new Date().toISOString()
      });
    }
  }

  console.log(`Seeded example client for user ${userId}`);
}
