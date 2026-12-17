import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  readWeddingConfig,
  sanitizePublicConfig,
  writeWeddingConfig,
} from "@/lib/server-store";
import { WeddingConfig } from "@/types/wedding";

export async function GET(request: NextRequest) {
  try {
    const scope = request.nextUrl.searchParams.get("scope");
    const config = await readWeddingConfig();

    if (scope === "admin") {
      const authed = await isAdminAuthenticated();
      if (!authed) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
      return NextResponse.json(config);
    }

    return NextResponse.json(sanitizePublicConfig(config));
  } catch {
    return NextResponse.json(
      { error: "Failed to read wedding configuration." },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const authed = await isAdminAuthenticated();
    if (!authed) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = (await request.json()) as Partial<WeddingConfig>;
    const current = await readWeddingConfig();

    const updated: WeddingConfig = {
      ...current,
      couple: {
        ...current.couple,
        ...(body.couple ?? {}),
      },
      story: Array.isArray(body.story) ? body.story : current.story,
      events: Array.isArray(body.events) ? body.events : current.events,
      guests: current.guests,
      version: 2,
      updatedAt: new Date().toISOString(),
    };

    const saved = await writeWeddingConfig(updated);
    return NextResponse.json(saved);
  } catch {
    return NextResponse.json(
      { error: "Failed to save wedding configuration." },
      { status: 500 }
    );
  }
}
