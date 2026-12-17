"use client";

import { Plus, Trash2 } from "lucide-react";
import { StoryMilestone, WeddingEvent } from "@/types/wedding";

interface StoryAndEventsManagerProps {
  story: StoryMilestone[];
  events: WeddingEvent[];
  onChangeStory: (next: StoryMilestone[]) => void;
  onChangeEvents: (next: WeddingEvent[]) => void;
}

export function StoryAndEventsManager({
  story,
  events,
  onChangeStory,
  onChangeEvents,
}: StoryAndEventsManagerProps) {
  const addMilestone = () => {
    onChangeStory([
      ...story,
      {
        id: `story-${Date.now()}`,
        year: "۲۰۲۷",
        title: "نیا باب",
        note: "مختصر تفصیل یہاں لکھیں۔",
      },
    ]);
  };

  const updateMilestone = (id: string, patch: Partial<StoryMilestone>) => {
    onChangeStory(story.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  };

  const addEvent = () => {
    onChangeEvents([
      ...events,
      {
        id: `event-${Date.now()}`,
        title: "نئی تقریب",
        dateDisplay: "ہفتہ، ۲۳ اکتوبر ۲۰۲۷",
        timeDisplay: "شام ۷:۰۰ بجے",
        venueName: "لاہور",
        mapUrl: "https://maps.google.com/?q=Lahore",
        isoStart: "2027-10-23T19:00:00+05:00",
        isoEnd: "2027-10-23T23:00:00+05:00",
      },
    ]);
  };

  const updateEvent = (id: string, patch: Partial<WeddingEvent>) => {
    onChangeEvents(events.map((e) => (e.id === id ? { ...e, ...patch } : e)));
  };

  return (
    <div className="space-y-10 font-ui">
      {/* Compact Story Milestones */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold text-[#F5EFE6]">
              Story Milestones (ہماری کہانی)
            </h2>
            <p className="text-xs text-[#F5EFE6]/65 mt-0.5">
              Keep milestones concise: year, short title, and 1 brief line.
            </p>
          </div>
          <button
            type="button"
            onClick={addMilestone}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#C9A86A] px-4 py-2 text-xs font-semibold text-[#0D0B0A] hover:bg-[#F5EFE6] cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Milestone</span>
          </button>
        </div>

        <div className="space-y-3">
          {story.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-[#C9A86A]/20 bg-[#0D0B0A] p-4 space-y-3"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 flex-1">
                  <input
                    dir="rtl"
                    type="text"
                    value={item.year}
                    onChange={(e) =>
                      updateMilestone(item.id, { year: e.target.value })
                    }
                    placeholder="سال (۲۰۲۷)"
                    className="rounded-xl border border-[#C9A86A]/25 bg-[#171412] px-3 py-2 font-urdu-body text-sm text-[#C9A86A] focus:border-[#C9A86A] focus:outline-none"
                  />
                  <input
                    dir="rtl"
                    type="text"
                    value={item.title}
                    onChange={(e) =>
                      updateMilestone(item.id, { title: e.target.value })
                    }
                    placeholder="عنوان"
                    className="sm:col-span-2 rounded-xl border border-[#C9A86A]/25 bg-[#171412] px-3 py-2 font-urdu-body text-sm text-[#F5EFE6] focus:border-[#C9A86A] focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onChangeStory(story.filter((s) => s.id !== item.id))
                  }
                  aria-label="Delete milestone"
                  className="rounded-xl border border-[#C9A86A]/25 bg-[#171412] p-2.5 text-[#F5EFE6]/70 hover:text-[#C9A86A] hover:border-[#C9A86A] cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <input
                dir="rtl"
                type="text"
                value={item.note}
                onChange={(e) =>
                  updateMilestone(item.id, { note: e.target.value })
                }
                placeholder="ایک مختصر سطر"
                className="w-full rounded-xl border border-[#C9A86A]/25 bg-[#171412] px-3 py-2 font-urdu-body text-sm text-[#F5EFE6]/85 focus:border-[#C9A86A] focus:outline-none"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Compact Wedding Events */}
      <section className="space-y-4 pt-8 border-t border-[#C9A86A]/15">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold text-[#F5EFE6]">
              Wedding Events (تقریبات)
            </h2>
            <p className="text-xs text-[#F5EFE6]/65 mt-0.5">
              Manage event title, date, time, venue, and map/calendar links.
            </p>
          </div>
          <button
            type="button"
            onClick={addEvent}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#C9A86A] px-4 py-2 text-xs font-semibold text-[#0D0B0A] hover:bg-[#F5EFE6] cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Event</span>
          </button>
        </div>

        <div className="space-y-4">
          {events.map((event) => (
            <div
              key={event.id}
              className="rounded-2xl border border-[#C9A86A]/20 bg-[#0D0B0A] p-4 sm:p-5 space-y-3"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-urdu-body text-lg text-[#C9A86A] font-semibold">
                  {event.title || "تقریب"}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onChangeEvents(events.filter((e) => e.id !== event.id))
                  }
                  aria-label="Delete event"
                  className="rounded-xl border border-[#C9A86A]/25 bg-[#171412] p-2 text-[#F5EFE6]/70 hover:text-[#C9A86A] hover:border-[#C9A86A] cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Field
                  label="Event Title (عنوان)"
                  dir="rtl"
                  value={event.title}
                  onChange={(v) => updateEvent(event.id, { title: v })}
                />
                <Field
                  label="Day & Date (دن اور تاریخ)"
                  dir="rtl"
                  value={event.dateDisplay}
                  onChange={(v) => updateEvent(event.id, { dateDisplay: v })}
                />
                <Field
                  label="Time (وقت)"
                  dir="rtl"
                  value={event.timeDisplay}
                  onChange={(v) => updateEvent(event.id, { timeDisplay: v })}
                />
                <Field
                  label="Venue Name (مقام)"
                  dir="rtl"
                  value={event.venueName}
                  onChange={(v) => updateEvent(event.id, { venueName: v })}
                />
                <Field
                  label="Map URL"
                  dir="ltr"
                  value={event.mapUrl}
                  onChange={(v) => updateEvent(event.id, { mapUrl: v })}
                />
                <Field
                  label="ISO Start (Calendar)"
                  dir="ltr"
                  value={event.isoStart}
                  onChange={(v) => updateEvent(event.id, { isoStart: v })}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function Field({
  label,
  value,
  dir,
  onChange,
}: {
  label: string;
  value: string;
  dir: "rtl" | "ltr";
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="block text-[10px] uppercase tracking-[0.16em] text-[#C9A86A] mb-1">
        {label}
      </label>
      <input
        dir={dir}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full rounded-xl border border-[#C9A86A]/25 bg-[#171412] px-3 py-2 text-sm text-[#F5EFE6] focus:border-[#C9A86A] focus:outline-none ${
          dir === "rtl" ? "font-urdu-body" : "font-ui"
        }`}
      />
    </div>
  );
}
