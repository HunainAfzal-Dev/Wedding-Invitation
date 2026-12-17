import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  readWeddingConfig,
  recordGuestVisit,
  removeGuestVisit,
} from "@/lib/server-store";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as { name?: string };
    const name = (body.name ?? "").trim();
    if (!name) {
      return NextResponse.json(
        { error: "Guest name is required." },
        { status: 400 }
      );
    }
    const entry = await recordGuestVisit(name);
    return NextResponse.json(entry, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Could not record guest name." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const id = request.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing guest id." }, { status: 400 });
  }

  await removeGuestVisit(id);
  const config = await readWeddingConfig();
  return NextResponse.json({ guests: config.guests });
}
