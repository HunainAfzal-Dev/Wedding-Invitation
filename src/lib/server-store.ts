import { INITIAL_WEDDING_CONFIG } from "@/data/seed";
import { GuestVisitEntry, WeddingConfig } from "@/types/wedding";

const SUPABASE_TABLE = "wedding_config";
const CONFIG_ROW_ID = "main";

export type PersistenceBackend = "supabase" | "ephemeral-memory";

export interface LoadedWeddingStore {
  config: WeddingConfig;
  source: "database" | "memory" | "seed";
  backend: PersistenceBackend;
}

const globalForStore = globalThis as typeof globalThis & {
  __weddingConfigCache?: WeddingConfig;
  __weddingConfigPersisted?: boolean;
};

function cloneSeed(): WeddingConfig {
  return JSON.parse(JSON.stringify(INITIAL_WEDDING_CONFIG)) as WeddingConfig;
}

function normalizeConfig(parsed: Partial<WeddingConfig> | null): WeddingConfig {
  const seed = cloneSeed();
  if (!parsed || parsed.version !== 2 || !parsed.couple?.brideName) {
    return seed;
  }

  return {
    ...seed,
    ...parsed,
    version: 2,
    couple: { ...seed.couple, ...(parsed.couple ?? {}) },
    story: Array.isArray(parsed.story) ? parsed.story : seed.story,
    events: Array.isArray(parsed.events) ? parsed.events : seed.events,
    guests: Array.isArray(parsed.guests) ? parsed.guests : seed.guests,
  };
}

export function sanitizePublicConfig(
  config: WeddingConfig
): Omit<WeddingConfig, "guests"> {
  const { guests: _guests, ...publicData } = config;
  return publicData;
}

function getSupabaseConfig(): { url: string; key: string } | null {
  const url =
    process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || "";
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    "";

  if (!url.trim() || !key.trim()) return null;
  return { url: url.replace(/\/+$/, ""), key: key.trim() };
}

export function getPersistenceBackend(): PersistenceBackend {
  return getSupabaseConfig() ? "supabase" : "ephemeral-memory";
}

async function readFromSupabase(): Promise<WeddingConfig | null> {
  const sb = getSupabaseConfig();
  if (!sb) return null;

  const endpoint = `${sb.url}/rest/v1/${SUPABASE_TABLE}?id=eq.${encodeURIComponent(
    CONFIG_ROW_ID
  )}&select=data&limit=1`;

  const res = await fetch(endpoint, {
    method: "GET",
    headers: {
      apikey: sb.key,
      Authorization: `Bearer ${sb.key}`,
      Accept: "application/json",
    },
    cache: "no-store",
  });

  if (!res.ok) {
    const details = await res.text().catch(() => "");
    throw new Error(`Supabase read failed (${res.status}): ${details}`);
  }

  const rows = (await res.json()) as Array<{ data?: Partial<WeddingConfig> }>;
  if (!Array.isArray(rows) || rows.length === 0 || !rows[0]?.data) {
    return null;
  }

  return normalizeConfig(rows[0].data);
}

async function writeToSupabase(config: WeddingConfig): Promise<void> {
  const sb = getSupabaseConfig();
  if (!sb) return;

  const endpoint = `${sb.url}/rest/v1/${SUPABASE_TABLE}?on_conflict=id`;
  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      apikey: sb.key,
      Authorization: `Bearer ${sb.key}`,
      "Content-Type": "application/json",
      Prefer: "resolution=merge-duplicates,return=representation",
    },
    body: JSON.stringify({
      id: CONFIG_ROW_ID,
      data: config,
      updated_at: config.updatedAt,
    }),
  });

  if (!res.ok) {
    const details = await res.text().catch(() => "");
    throw new Error(`Supabase save failed (${res.status}): ${details}`);
  }
}

export async function loadWeddingStore(): Promise<LoadedWeddingStore> {
  const backend = getPersistenceBackend();

  if (backend === "supabase") {
    try {
      const dbConfig = await readFromSupabase();
      if (dbConfig) {
        globalForStore.__weddingConfigCache = dbConfig;
        globalForStore.__weddingConfigPersisted = true;
        return { config: dbConfig, source: "database", backend };
      }
      return { config: cloneSeed(), source: "seed", backend };
    } catch (err) {
      console.error("[server-store] Supabase read error:", err);
      if (globalForStore.__weddingConfigCache) {
        return {
          config: globalForStore.__weddingConfigCache,
          source: "memory",
          backend,
        };
      }
      return { config: cloneSeed(), source: "seed", backend };
    }
  }

  if (
    globalForStore.__weddingConfigCache &&
    globalForStore.__weddingConfigPersisted
  ) {
    return {
      config: globalForStore.__weddingConfigCache,
      source: "memory",
      backend,
    };
  }

  return { config: cloneSeed(), source: "seed", backend };
}

export async function readWeddingConfig(): Promise<WeddingConfig> {
  const { config } = await loadWeddingStore();
  return config;
}

export async function writeWeddingConfig(
  next: WeddingConfig
): Promise<WeddingConfig> {
  const stamped: WeddingConfig = {
    ...normalizeConfig(next),
    version: 2,
    updatedAt: new Date().toISOString(),
  };

  if (getPersistenceBackend() === "supabase") {
    await writeToSupabase(stamped);
  }

  globalForStore.__weddingConfigCache = stamped;
  globalForStore.__weddingConfigPersisted = true;
  return stamped;
}

export async function recordGuestVisit(name: string): Promise<GuestVisitEntry> {
  const config = await readWeddingConfig();
  const cleanName = name.trim().slice(0, 80);
  const entry: GuestVisitEntry = {
    id: `guest-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name: cleanName,
    visitedAt: new Date().toISOString(),
  };
  config.guests = [entry, ...config.guests].slice(0, 200);
  await writeWeddingConfig(config);
  return entry;
}

export async function removeGuestVisit(id: string): Promise<boolean> {
  const config = await readWeddingConfig();
  const before = config.guests.length;
  config.guests = config.guests.filter((g) => g.id !== id);
  if (config.guests.length === before) return false;
  await writeWeddingConfig(config);
  return true;
}
