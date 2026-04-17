import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createClientRecord } from "@/lib/clients";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { name, company, email, projectType } = await req.json();

    if (!name) {
      return NextResponse.json({ error: "Name is required" }, { status: 400 });
    }

    const client = await createClientRecord(user.id, name, company, email, projectType);

    return NextResponse.json({ success: true, client });
  } catch (error) {
    console.error("Create Client API Error:", error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
