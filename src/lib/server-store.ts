import { promises as fs } from "fs";
import path from "path";
import { INITIAL_WEDDING_CONFIG } from "@/data/seed";
import { GuestVisitEntry, WeddingConfig } from "@/types/wedding";

const DATA_DIR = path.join(process.cwd(), "data");
const STORE_PATH = path.join(DATA_DIR, "wedding-store.json");

function cloneSeed(): WeddingConfig {
  return JSON.parse(JSON.stringify(INITIAL_WEDDING_CONFIG)) as WeddingConfig;
}

export function sanitizePublicConfig(
  config: WeddingConfig
): Omit<WeddingConfig, "guests"> {
  const { guests: _guests, ...publicData } = config;
  return publicData;
}

async function ensureStoreFile(): Promise<WeddingConfig> {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const raw = await fs.readFile(STORE_PATH, "utf-8");
    const parsed = JSON.parse(raw) as Partial<WeddingConfig>;

    // Upgrade older v1 store cleanly to simplified v2 schema
    if (!parsed || parsed.version !== 2 || !parsed.couple?.brideName) {
      const fresh = cloneSeed();
      await fs.writeFile(STORE_PATH, JSON.stringify(fresh, null, 2), "utf-8");
      return fresh;
    }

    const seed = cloneSeed();
    return {
      ...seed,
      ...parsed,
      couple: { ...seed.couple, ...(parsed.couple ?? {}) },
      story: Array.isArray(parsed.story) ? parsed.story : seed.story,
      events: Array.isArray(parsed.events) ? parsed.events : seed.events,
      guests: Array.isArray(parsed.guests) ? parsed.guests : seed.guests,
    };
  } catch {
    const seed = cloneSeed();
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(STORE_PATH, JSON.stringify(seed, null, 2), "utf-8");
    return seed;
  }
}

export async function readWeddingConfig(): Promise<WeddingConfig> {
  return ensureStoreFile();
}

export async function writeWeddingConfig(
  next: WeddingConfig
): Promise<WeddingConfig> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const stamped: WeddingConfig = {
    ...next,
    version: 2,
    updatedAt: new Date().toISOString(),
  };
  await fs.writeFile(STORE_PATH, JSON.stringify(stamped, null, 2), "utf-8");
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
