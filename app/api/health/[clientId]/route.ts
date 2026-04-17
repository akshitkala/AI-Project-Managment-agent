import { NextRequest, NextResponse } from "next/server";

/**
 * @route GET /api/health/[clientId]
 * @desc Calculates client health score from Supabase metadata (interactions.status).
 */
export async function GET(
  req: NextRequest,
  { params }: { params: { clientId: string } }
) {
  try {
    const clientId = params.clientId;

    // TODO: Aggregate interaction frequency, sentiment, and open items
    return NextResponse.json({
      score: 72,
      band: "amber",
      breakdown: {
        frequency: 80,
        sentiment: 65,
        openItems: 20,
        recency: 90,
      },
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Health calculation failed" }, { status: 500 });
  }
}
