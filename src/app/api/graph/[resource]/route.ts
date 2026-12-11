import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { RAW_RESOURCES } from "@/lib/graph";

// Graph API 風のモックエンドポイント: /api/graph/me, /api/graph/tasks ...
export async function GET(_req: Request, ctx: { params: Promise<{ resource: string }> }) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const { resource } = await ctx.params;
  const data = RAW_RESOURCES[resource];
  if (!data) return NextResponse.json({ error: "not found" }, { status: 404 });
  return NextResponse.json(data);
}
