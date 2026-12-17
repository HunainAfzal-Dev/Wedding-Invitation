import { promises as fs } from "fs";
import os from "os";
import path from "path";
import { INITIAL_WEDDING_CONFIG } from "@/data/seed";
import { GuestVisitEntry, WeddingConfig } from "@/types/wedding";

const KV_KEY = "wedding_invitation_config_v2";

const IS_SERVERLESS = Boolean(
  process.env.VERCEL ||
    process.env.VERCEL_ENV ||
    process.env.AWS_LAMBDA_FUNCTION_NAME ||
    process.env.NETLIFY
);

const LOCAL_DATA_DIR = path.join(process.cwd(), "data");
const LOCAL_STORE_PATH = path.join(LOCAL_DATA_DIR, "wedding-store.json");
const TMP_STORE_PATH = path.join(os.tmpdir(), "wedding-store.json");

const globalForStore = globalThis as typeof globalThis & {
  __weddingConfigCache?: WeddingConfig;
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

function getKvCredentials(): { url: string; token: string } | null {
  const url =
    process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || "";
  const token =
    process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || "";
  if (!url || !token) return null;
  return { url: url.replace(/\/+$/, ""), token };
}

async function readFromKv(): Promise<WeddingConfig | null> {
  const kv = getKvCredentials();
  if (!kv) return null;

  try {
    const res = await fetch(`${kv.url}/get/${encodeURIComponent(KV_KEY)}`, {
      headers: { Authorization: `Bearer ${kv.token}` },
      cache: "no-store",
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { result?: string | Partial<WeddingConfig> | null };
    if (!data.result) return null;
    const parsed = (
      typeof data.result === "string" ? JSON.parse(data.result) : data.result
    ) as Partial<WeddingConfig>;
    return normalizeConfig(parsed);
  } catch {
    return null;
  }
}

async function writeToKv(config: WeddingConfig): Promise<void> {
  const kv = getKvCredentials();
  if (!kv) return;

  try {
    await fetch(`${kv.url}/set/${encodeURIComponent(KV_KEY)}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${kv.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(config),
    });
  } catch {
    // Non-fatal fallback to warm memory / tmp store
  }
}

async function readFromSafeFile(): Promise<WeddingConfig | null> {
  const filePath = IS_SERVERLESS ? TMP_STORE_PATH : LOCAL_STORE_PATH;
  try {
    const raw = await fs.readFile(filePath, "utf-8");
    const parsed = JSON.parse(raw) as Partial<WeddingConfig>;
    return normalizeConfig(parsed);
  } catch {
    return null;
  }
}

async function writeToSafeFile(config: WeddingConfig): Promise<void> {
  try {
    if (IS_SERVERLESS) {
      // On serverless platforms (e.g. Vercel /var/task), only /tmp is writable.
      await fs.writeFile(TMP_STORE_PATH, JSON.stringify(config, null, 2), "utf-8");
      return;
    }

    await fs.mkdir(LOCAL_DATA_DIR, { recursive: true });
    await fs.writeFile(
      LOCAL_STORE_PATH,
      JSON.stringify(config, null, 2),
      "utf-8"
    );
  } catch {
    // Never crash if filesystem is read-only; in-memory / KV state remains valid.
  }
}

export async function readWeddingConfig(): Promise<WeddingConfig> {
  const kvConfig = await readFromKv();
  if (kvConfig) {
    globalForStore.__weddingConfigCache = kvConfig;
    return kvConfig;
  }

  if (globalForStore.__weddingConfigCache) {
    return globalForStore.__weddingConfigCache;
  }

  const fileConfig = await readFromSafeFile();
  if (fileConfig) {
    globalForStore.__weddingConfigCache = fileConfig;
    return fileConfig;
  }

  const seed = cloneSeed();
  globalForStore.__weddingConfigCache = seed;
  return seed;
}

export async function writeWeddingConfig(
  next: WeddingConfig
): Promise<WeddingConfig> {
  const stamped: WeddingConfig = {
    ...normalizeConfig(next),
    version: 2,
    updatedAt: new Date().toISOString(),
  };

  globalForStore.__weddingConfigCache = stamped;
  await Promise.all([writeToKv(stamped), writeToSafeFile(stamped)]);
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
