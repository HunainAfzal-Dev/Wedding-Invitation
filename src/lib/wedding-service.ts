"use client";

import { INITIAL_WEDDING_CONFIG } from "@/data/seed";
import { GuestVisitEntry, WeddingConfig } from "@/types/wedding";

const GUEST_NAME_KEY = "wedding_guest_name_v2";
const PUBLIC_CACHE_KEY = "wedding_public_cache_v2";

export type PublicWeddingConfig = Omit<WeddingConfig, "guests">;

function getDefaultPublicConfig(): PublicWeddingConfig {
  const { guests: _g, ...rest } = INITIAL_WEDDING_CONFIG;
  return rest;
}

export function getStoredGuestName(): string {
  if (typeof window === "undefined") return "";
  return window.localStorage.getItem(GUEST_NAME_KEY) ?? "";
}

export function setStoredGuestName(name: string): void {
  if (typeof window === "undefined") return;
  const clean = name.trim();
  if (clean) {
    window.localStorage.setItem(GUEST_NAME_KEY, clean);
  } else {
    window.localStorage.removeItem(GUEST_NAME_KEY);
  }
}

export function readPublicCache(): PublicWeddingConfig {
  if (typeof window === "undefined") return getDefaultPublicConfig();
  try {
    const raw = window.localStorage.getItem(PUBLIC_CACHE_KEY);
    if (!raw) return getDefaultPublicConfig();
    return JSON.parse(raw) as PublicWeddingConfig;
  } catch {
    return getDefaultPublicConfig();
  }
}

export function writePublicCache(data: PublicWeddingConfig): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(PUBLIC_CACHE_KEY, JSON.stringify(data));
  } catch {
    // ignore quota errors
  }
}

export async function fetchPublicWeddingConfig(): Promise<PublicWeddingConfig> {
  try {
    const res = await fetch("/api/wedding", { cache: "no-store" });
    if (!res.ok) throw new Error("Failed");
    const data = (await res.json()) as PublicWeddingConfig;
    writePublicCache(data);
    return data;
  } catch {
    return readPublicCache();
  }
}

export async function logGuestNameVisit(name: string): Promise<void> {
  try {
    await fetch("/api/guests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });
  } catch {
    // non-blocking
  }
}

export async function checkAdminSession(): Promise<boolean> {
  try {
    const res = await fetch("/api/auth/verify", { cache: "no-store" });
    if (!res.ok) return false;
    const data = (await res.json()) as { authenticated: boolean };
    return Boolean(data.authenticated);
  } catch {
    return false;
  }
}

export async function loginAdmin(
  username: string,
  password: string
): Promise<boolean> {
  const res = await fetch("/api/auth/verify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  if (!res.ok) return false;
  const data = (await res.json()) as { authenticated: boolean };
  return Boolean(data.authenticated);
}

export async function logoutAdmin(): Promise<void> {
  await fetch("/api/auth/verify", { method: "DELETE" });
}

export async function fetchAdminWeddingConfig(): Promise<WeddingConfig> {
  const res = await fetch("/api/wedding?scope=admin", { cache: "no-store" });
  if (!res.ok) {
    throw new Error("Unauthorized or failed to load admin configuration");
  }
  return (await res.json()) as WeddingConfig;
}

export async function saveAdminWeddingConfig(
  next: Omit<WeddingConfig, "guests" | "updatedAt" | "version">
): Promise<WeddingConfig> {
  const res = await fetch("/api/wedding", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(next),
  });
  if (!res.ok) {
    const err = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(err.error ?? "Failed to save changes");
  }
  const saved = (await res.json()) as WeddingConfig;
  const { guests: _g, ...pub } = saved;
  writePublicCache(pub);
  return saved;
}

export async function deleteGuestVisit(id: string): Promise<GuestVisitEntry[]> {
  const res = await fetch(`/api/guests?id=${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to remove guest entry");
  const data = (await res.json()) as { guests: GuestVisitEntry[] };
  return data.guests;
}
