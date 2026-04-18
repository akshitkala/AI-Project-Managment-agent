import { NextRequest, NextResponse } from "next/server";
import { buildChatMessages } from "@/lib/agents/chat";
import { saveChatMessage, getChatHistory } from "@/lib/chat";
import { getClientById } from "@/lib/clients";
import { queryForChat } from "@/lib/hindsight";
import { createClient } from "@/lib/supabase/server";

const GROQ_API_KEY = process.env.GROQ_API_KEY;
const MODEL = "llama-3.1-70b-versatile";

/**
 * @route POST /api/chat/[clientId]
 * @desc Streams AI response using context from Supabase and Hindsight.
 */
export async function POST(
  req: NextRequest,
  { params }: { params: { clientId: string } }
) {
  try {
    const { message } = await req.json();
    const clientId = params.clientId;

    if (!message) return NextResponse.json({ error: "Empty message" }, { status: 400 });

    // 0. Authenticate the user
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    // 1. Get Client Info
    const client = await getClientById(clientId);

    // 2. Fetch History (Supabase)
    const history = await getChatHistory(clientId);
    const recentHistory = history.map(h => ({ role: h.role, content: h.content }));

    // 3. Query Hindsight (Real integration)
    const memories = await queryForChat(clientId, client.user_id, 50);

    // 4. Build Messages
    const messages = buildChatMessages(
      { clientName: client.name, recentHistory, memories },
      message
    );

    // 5. Save User Message to Supabase
    await saveChatMessage(clientId, 'user', message);

    // 6. Call Groq with Streaming
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: MODEL,
        messages,
        stream: true,
      }),
    });

    if (!response.ok) throw new Error("Groq API failed");

    // Pass-through the stream to the client
    const stream = new ReadableStream({
      async start(controller) {
        if (!response.body) return;
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let fullAiResponse = "";

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          
          const chunk = decoder.decode(value);
          const lines = chunk.split("\n");
          
          for (const line of lines) {
            if (line.startsWith("data: ") && line !== "data: [DONE]") {
              try {
                const data = JSON.parse(line.slice(6));
                const content = data.choices[0].delta.content;
                if (content) {
                  fullAiResponse += content;
                  controller.enqueue(new TextEncoder().encode(content));
                }
              } catch (e) {}
            }
          }
        }
        
        // 7. Save Assistant Message To Supabase when stream ends
        await saveChatMessage(clientId, 'assistant', fullAiResponse);
        controller.close();
      },
    });

    return new Response(stream, {
      headers: { "Content-Type": "text/event-stream" },
    });
  } catch (error) {
    console.error("Chat API Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
