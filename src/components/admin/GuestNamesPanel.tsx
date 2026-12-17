"use client";

import { Trash2, Users } from "lucide-react";
import { useState } from "react";
import { deleteGuestVisit } from "@/lib/wedding-service";
import { GuestVisitEntry } from "@/types/wedding";

interface GuestNamesPanelProps {
  guests: GuestVisitEntry[];
  onChangeGuests: (next: GuestVisitEntry[]) => void;
}

export function GuestNamesPanel({
  guests,
  onChangeGuests,
}: GuestNamesPanelProps) {
  const [busyId, setBusyId] = useState<string | null>(null);

  const handleRemove = async (id: string) => {
    setBusyId(id);
    try {
      const updated = await deleteGuestVisit(id);
      onChangeGuests(updated);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-5 font-ui">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-[#F5EFE6]">
            Guest Names Entered
          </h2>
          <p className="mt-0.5 text-xs text-[#F5EFE6]/65">
            Lightweight record of guests who entered their name to open the
            invitation.
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A86A]/30 bg-[#0D0B0A] px-3.5 py-1.5 text-xs text-[#C9A86A]">
          <Users className="h-3.5 w-3.5" />
          <span>{guests.length}</span>
        </span>
      </div>

      {guests.length === 0 ? (
        <div className="rounded-2xl border border-[#C9A86A]/15 bg-[#0D0B0A] py-10 text-center text-xs text-[#F5EFE6]/55">
          No guest names recorded yet.
        </div>
      ) : (
        <div className="divide-y divide-[#C9A86A]/15 rounded-2xl border border-[#C9A86A]/20 bg-[#0D0B0A] overflow-hidden">
          {guests.map((guest) => (
            <div
              key={guest.id}
              className="px-4 py-3.5 flex items-center justify-between gap-4"
            >
              <div>
                <p dir="rtl" className="font-urdu-body text-base text-[#F5EFE6]">
                  جناب {guest.name} صاحب
                </p>
                <p className="text-[11px] text-[#F5EFE6]/50 mt-0.5">
                  {new Date(guest.visitedAt).toLocaleString()}
                </p>
              </div>
              <button
                type="button"
                disabled={busyId === guest.id}
                onClick={() => handleRemove(guest.id)}
                aria-label={`Remove ${guest.name}`}
                className="rounded-xl border border-[#C9A86A]/20 bg-[#171412] p-2 text-[#F5EFE6]/65 hover:text-[#C9A86A] hover:border-[#C9A86A] cursor-pointer disabled:opacity-40"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
