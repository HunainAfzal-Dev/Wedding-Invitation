import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  getPersistenceBackend,
  loadWeddingStore,
  readWeddingConfig,
  sanitizePublicConfig,
  writeWeddingConfig,
} from "@/lib/server-store";
import { WeddingConfig } from "@/types/wedding";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
  Pragma: "no-cache",
  Expires: "0",
};

export async function GET(request: NextRequest) {
  try {
    const scope = request.nextUrl.searchParams.get("scope");
    const store = await loadWeddingStore();

    if (scope === "admin") {
      const authed = await isAdminAuthenticated();
      if (!authed) {
        return NextResponse.json(
          { error: "Unauthorized" },
          { status: 401, headers: NO_STORE_HEADERS }
        );
      }
      return NextResponse.json(
        {
          ...store.config,
          _meta: {
            source: store.source,
            backend: store.backend,
          },
        },
        { headers: NO_STORE_HEADERS }
      );
    }

    return NextResponse.json(
      {
        ...sanitizePublicConfig(store.config),
        _source: store.source,
      },
      { headers: NO_STORE_HEADERS }
    );
  } catch {
    return NextResponse.json(
      { error: "Failed to read wedding configuration." },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const authed = await isAdminAuthenticated();
    if (!authed) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401, headers: NO_STORE_HEADERS }
      );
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
    const backend = getPersistenceBackend();

    return NextResponse.json(
      {
        ...saved,
        _meta: {
          source: backend === "supabase" ? "database" : "memory",
          backend,
        },
      },
      { headers: NO_STORE_HEADERS }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to save wedding configuration.";
    return NextResponse.json(
      { error: message },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
