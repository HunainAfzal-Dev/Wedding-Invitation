"use client";

import { CoupleDetails } from "@/types/wedding";

interface InvitationDetailsEditorProps {
  couple: CoupleDetails;
  onChange: (next: CoupleDetails) => void;
}

export function InvitationDetailsEditor({
  couple,
  onChange,
}: InvitationDetailsEditorProps) {
  const update = <K extends keyof CoupleDetails>(
    key: K,
    value: CoupleDetails[K]
  ) => {
    onChange({ ...couple, [key]: value });
  };

  return (
    <div className="space-y-6 font-ui">
      <div>
        <h2 className="text-xl font-semibold text-[#F5EFE6]">
          Groom, Bride &amp; Invitation Details
        </h2>
        <p className="mt-1 text-xs text-[#F5EFE6]/65">
          Edit couple names, key dates/venue, and the main Urdu greeting text.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <RtlField
          label="Bride Name (دلہن کا نام)"
          value={couple.brideName}
          onChange={(v) => update("brideName", v)}
        />
        <RtlField
          label="Groom Name (دولہا کا نام)"
          value={couple.groomName}
          onChange={(v) => update("groomName", v)}
        />
        <RtlField
          label="Monogram (مونوگرام)"
          value={couple.monogram}
          onChange={(v) => update("monogram", v)}
        />
        <RtlField
          label="Blessing Line (بسم اللہ)"
          value={couple.blessingLine}
          onChange={(v) => update("blessingLine", v)}
        />
        <RtlField
          label="Wedding Dates (تاریخیں)"
          value={couple.weddingDateDisplay}
          onChange={(v) => update("weddingDateDisplay", v)}
        />
        <RtlField
          label="Main Venue (مرکزی مقام)"
          value={couple.mainVenue}
          onChange={(v) => update("mainVenue", v)}
        />
        <RtlField
          label="City (شہر)"
          value={couple.city}
          onChange={(v) => update("city", v)}
        />
        <RtlField
          label="Parents / Family Line (خاندان کی جانب سے)"
          value={couple.parentsLine}
          onChange={(v) => update("parentsLine", v)}
        />
      </div>

      <div>
        <label className="block text-[11px] uppercase tracking-[0.16em] text-[#C9A86A] mb-1.5">
          Main Urdu Invitation Text (مرکزی دعوت نامہ تحریر)
        </label>
        <textarea
          dir="rtl"
          rows={3}
          value={couple.invitationText}
          onChange={(e) => update("invitationText", e.target.value)}
          className="w-full rounded-xl border border-[#C9A86A]/25 bg-[#0D0B0A] px-4 py-3 font-urdu-body text-sm text-[#F5EFE6] focus:border-[#C9A86A] focus:outline-none"
        />
      </div>
    </div>
  );
}

function RtlField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
}) {
  return (
    <div>
      <label className="block text-[11px] uppercase tracking-[0.16em] text-[#C9A86A] mb-1.5">
        {label}
      </label>
      <input
        dir="rtl"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full min-h-[44px] rounded-xl border border-[#C9A86A]/25 bg-[#0D0B0A] px-3.5 py-2.5 font-urdu-body text-sm text-[#F5EFE6] focus:border-[#C9A86A] focus:outline-none"
      />
    </div>
  );
}
