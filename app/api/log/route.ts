import { NextRequest, NextResponse } from "next/server";
import { extractNoteStructure } from "@/lib/agents/logging";
import { createInteraction } from "@/lib/interactions";

/**
 * @route POST /api/log
 * @desc Extracts structure from raw note and saves to Supabase.
 */
export async function POST(req: NextRequest) {
  try {
    const { rawNote, clientId, sourceLabel } = await req.json();

    if (!rawNote || !clientId) {
      return NextResponse.json({ success: false, error: "Missing required fields" }, { status: 400 });
    }

    // 1. Get current user
    const { createClient } = await import("@/lib/supabase/server");
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    // 2. Semantic Extraction (Groq)
    const extracted = await extractNoteStructure(rawNote);

    // 3. Write to Supabase interactions table
    // Fixed: Passed user.id as the first argument
    const interaction = await createInteraction(user.id, {
      client_id: clientId,
      raw_note: rawNote,
      topic: extracted.topic,
      preference: extracted.preference,
      deadline: extracted.deadline,
      sentiment: extracted.sentiment,
      confidence: extracted.confidence,
      source_label: sourceLabel || "manual",
    });

    // 4. Write to Hindsight (Real integration)
    if (user && interaction) {
      const { writeMemory } = await import("@/lib/hindsight");
      await writeMemory({
        user_id: user.id,
        client_id: clientId,
        topic: extracted.topic,
        preference: extracted.preference || "",
        deadline: extracted.deadline,
        raw_note: rawNote,
        sentiment: extracted.sentiment,
        timestamp: new Date().toISOString(),
      });
    }

    return NextResponse.json({ 
      success: true, 
      interaction,
      extracted 
    });
  } catch (error) {
    console.error("Logging API Error:", error);
    return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
  }
}

