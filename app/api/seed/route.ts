import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { seedNewUser } from "@/lib/seeds";

export const dynamic = "force-dynamic";

/**
 * @route POST /api/seed
 * @desc Manually triggers the onboarding seed for the current user.
 */
export async function POST(req: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await seedNewUser(user.id);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Seed API Error:", error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
