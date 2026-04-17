const GROQ_API_KEY = process.env.GROQ_API_KEY;
const MODEL = "llama-3.1-70b-versatile"; // High performance Groq model

export interface ExtractedInteraction {
  topic: string;
  preference: string;
  deadline: string | null;
  sentiment: number;
  confidence: number;
}

/**
 * Extracts structured data from a raw note using an LLM.
 */
export async function extractNoteStructure(rawNote: string): Promise<ExtractedInteraction> {
  if (!GROQ_API_KEY) {
    console.warn("GROQ_API_KEY not found. Returning mock extraction.");
    return mockExtraction(rawNote);
  }

  const systemPrompt = `
    You are a precision CRM intelligence agent. Extract structured data from the following raw client interaction note.
    
    Output JSON ONLY in this exact format:
    {
      "topic": "Brief topic name (2-4 words)",
      "preference": "A specific client preference if found, otherwise null",
      "deadline": "ISO date string if a deadline is mentioned, otherwise null",
      "sentiment": number between 0 and 1,
      "confidence": number between 0 and 1
    }
    
    Rules:
    - If no deadline is explicit, deadline is null.
    - If no preference is found, preference is null.
    - Be objective.
  `;

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: rawNote },
        ],
        response_format: { type: "json_object" },
      }),
    });

    const data = await response.json();
    const content = JSON.parse(data.choices[0].message.content);
    
    return {
      topic: content.topic || "Unknown",
      preference: content.preference || "",
      deadline: content.deadline || null,
      sentiment: content.sentiment ?? 0.5,
      confidence: content.confidence ?? 0.5,
    };
  } catch (error) {
    console.error("LLM Extraction failed:", error);
    return mockExtraction(rawNote);
  }
}

function mockExtraction(note: string): ExtractedInteraction {
  return {
    topic: "Consultation",
    preference: "None found",
    deadline: null,
    sentiment: 0.5,
    confidence: 0.1,
  };
}
