"use client";

import {
  CalendarDays,
  Check,
  ExternalLink,
  HeartHandshake,
  Loader2,
  LogOut,
  Save,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  fetchAdminWeddingConfig,
  logoutAdmin,
  saveAdminWeddingConfig,
} from "@/lib/wedding-service";
import { WeddingConfig } from "@/types/wedding";
import { MonogramCrest } from "../MonogramCrest";
import { AdminGate } from "./AdminGate";
import { GuestNamesPanel } from "./GuestNamesPanel";
import { InvitationDetailsEditor } from "./InvitationDetailsEditor";
import { StoryAndEventsManager } from "./StoryAndEventsManager";

type AdminTab = "details" | "story-events" | "guests";

export function AdminPortal({
  initialAuthenticated,
  monogram,
  initialData,
}: {
  initialAuthenticated: boolean;
  monogram: string;
  initialData: WeddingConfig | null;
}) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [config, setConfig] = useState<WeddingConfig | null>(initialData);
  const [loadingData, setLoadingData] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>("details");
  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (!authenticated || config) return;
    setLoadingData(true);
    fetchAdminWeddingConfig()
      .then((data) => setConfig(data))
      .catch(() => setAuthenticated(false))
      .finally(() => setLoadingData(false));
  }, [authenticated, config]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? "" : curr));
    }, 3000);
  };

  const handleSave = async () => {
    if (!config) return;
    setSaving(true);
    try {
      const saved = await saveAdminWeddingConfig({
        couple: config.couple,
        story: config.story,
        events: config.events,
      });
      setConfig(saved);
      setDirty(false);
      showToast("Changes saved.");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Save failed.");
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    await logoutAdmin();
    setAuthenticated(false);
    setConfig(null);
  };

  if (!authenticated) {
    return (
      <AdminGate
        monogram={monogram}
        onAuthenticated={() => setAuthenticated(true)}
      />
    );
  }

  if (loadingData || !config) {
    return (
      <div className="min-h-screen bg-[#0D0B0A] flex items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-[#C9A86A]" />
      </div>
    );
  }

  const tabs: { id: AdminTab; label: string; icon: typeof HeartHandshake }[] = [
    { id: "details", label: "Invitation Details", icon: HeartHandshake },
    { id: "story-events", label: "Story & Events", icon: CalendarDays },
    { id: "guests", label: "Guest Names", icon: Users },
  ];

  return (
    <div className="min-h-screen bg-[#0D0B0A] text-[#F5EFE6] font-ui">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-[#C9A86A]/20 bg-[#171412]/95 backdrop-blur-md">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <MonogramCrest monogram={config.couple.monogram} size="sm" />
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#C9A86A]">
                Admin Studio
              </p>
              <h1 className="font-urdu-body text-base text-[#F5EFE6]">
                {config.couple.brideName} و {config.couple.groomName}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {dirty && (
              <span className="rounded-full border border-[#C9A86A]/45 bg-[#0D0B0A] px-3 py-1 text-[11px] text-[#C9A86A]">
                Unsaved changes
              </span>
            )}

            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#C9A86A] px-4 py-2 text-xs font-semibold text-[#0D0B0A] hover:bg-[#F5EFE6] transition-colors cursor-pointer disabled:opacity-60"
            >
              {saving ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Save className="h-3.5 w-3.5" />
              )}
              <span>{saving ? "Saving..." : "Save"}</span>
            </button>

            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A86A]/30 bg-[#0D0B0A] px-3.5 py-2 text-xs text-[#F5EFE6] hover:border-[#C9A86A]"
            >
              <span>Preview</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#C9A86A]" />
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A86A]/20 bg-[#0D0B0A] px-3 py-2 text-xs text-[#F5EFE6]/70 hover:text-[#C9A86A] cursor-pointer"
              title="Sign out"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full border border-[#C9A86A]/45 bg-[#171412] px-4 py-2.5 text-xs text-[#F5EFE6] shadow-xl">
          <Check className="h-4 w-4 text-[#C9A86A]" />
          <span>{toast}</span>
        </div>
      )}

      {/* Content */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-7 space-y-6">
        {/* Clean Tab Bar */}
        <nav
          aria-label="Admin sections"
          className="flex items-center gap-2 overflow-x-auto pb-1"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? "bg-[#C9A86A] text-[#0D0B0A]"
                    : "border border-[#C9A86A]/20 bg-[#171412] text-[#F5EFE6]/75 hover:border-[#C9A86A]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Active Panel */}
        <main className="rounded-3xl border border-[#C9A86A]/20 bg-[#171412] p-5 sm:p-7">
          {activeTab === "details" && (
            <InvitationDetailsEditor
              couple={config.couple}
              onChange={(couple) => {
                setConfig((prev) => (prev ? { ...prev, couple } : prev));
                setDirty(true);
              }}
            />
          )}

          {activeTab === "story-events" && (
            <StoryAndEventsManager
              story={config.story}
              events={config.events}
              onChangeStory={(story) => {
                setConfig((prev) => (prev ? { ...prev, story } : prev));
                setDirty(true);
              }}
              onChangeEvents={(events) => {
                setConfig((prev) => (prev ? { ...prev, events } : prev));
                setDirty(true);
              }}
            />
          )}

          {activeTab === "guests" && (
            <GuestNamesPanel
              guests={config.guests}
              onChangeGuests={(guests) =>
                setConfig((prev) => (prev ? { ...prev, guests } : prev))
              }
            />
          )}
        </main>
      </div>
    </div>
  );
}
