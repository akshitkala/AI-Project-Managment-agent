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
      raw: "Initial briefing call. Artemis is very clear — she wants a 'Swiss International' aesthetic. High contrast, bold typography, lots of whitespace. No gradients, no rounded corners.",
      topic: "Design",
      pref: "Swiss International aesthetic — high contrast, bold type, no gradients",
      sent: 0.9,
    },
    {
      raw: "Timeline confirmed. Hard deadline for the clickable prototype is November 15th. She has a board presentation on the 18th and needs 3 days buffer to review.",
      topic: "Timeline",
      pref: null,
      deadline: "2026-11-15",
      sent: 0.6,
    },
    {
      raw: "Budget discussion. Phase 1 must stay under $50k. She was firm on this — said the CFO won't approve anything over that without a separate sign-off process.",
      topic: "Budget",
      pref: "Hard cap of $50k for Phase 1",
      sent: 0.5,
    },
    {
      raw: "Artemis prefers async communication. She does not want to be on calls more than once a week. Slack messages are fine but she only checks it in the morning. Email for anything requiring a decision.",
      topic: "Communication",
      pref: "Async-first. Max 1 call/week. Slack mornings only. Email for decisions.",
      sent: 0.8,
    },
    {
      raw: "First revision round feedback. She loved the hero section but pushed back hard on the navigation — said it felt 'too corporate'. Wants it to feel more editorial, like a magazine masthead.",
      topic: "Revision Feedback",
      pref: "Navigation should feel editorial, not corporate",
      sent: 0.7,
    },
    {
      raw: "Scope creep flag. Artemis asked if we could add a mobile app to Phase 1. I pushed back and she agreed to move it to Phase 2. Need to document this to avoid revisiting.",
      topic: "Scope",
      pref: "Mobile app deferred to Phase 2 — agreed",
      sent: 0.6,
    },
    {
      raw: "Payment terms agreed. 50% upfront, 50% on final delivery. She prefers invoices via Stripe. Net-15 payment terms.",
      topic: "Payment",
      pref: "50/50 split. Stripe invoices. Net-15.",
      sent: 0.9,
    },
    {
      raw: "End of week check-in. Artemis mentioned she's under pressure from her CEO to show progress. She's anxious about the timeline. Reassured her we're on track. Sentiment felt tense.",
      topic: "Relationship",
      pref: null,
      sent: 0.3,
    },
  ];

  // 2. Insert into Supabase + Hindsight
  for (const item of exampleInteractions) {
    const interaction = await createInteraction(userId, {
      client_id: client.id,
      raw_note: item.raw,
      topic: item.topic,
      preference: item.pref ?? undefined,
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
