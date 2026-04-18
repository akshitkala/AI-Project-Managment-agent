import { NextRequest, NextResponse } from "next/server";
import { getChatHistory } from "@/lib/chat";
import { createClient } from "@/lib/supabase/server";

/**
 * @route GET /api/chat/[clientId]/history
 * @desc Returns persisted chat message history for a client from Supabase.
 */
export async function GET(
  req: NextRequest,
  { params }: { params: { clientId: string } }
) {
  try {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const history = await getChatHistory(params.clientId);

    // Return in the format ChatPanel expects: { role, content }[]
    const formatted = history.map(h => ({ role: h.role, content: h.content }));
    return NextResponse.json(formatted);
  } catch (error) {
    console.error("Chat history fetch error:", error);
    return NextResponse.json([], { status: 200 }); // Return empty on error — non-critical
  }
}
