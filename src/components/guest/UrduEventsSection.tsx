"use client";

import { motion } from "framer-motion";
import { Calendar, CalendarPlus, Clock, MapPin } from "lucide-react";
import { buildGoogleCalendarUrl, downloadEventIcs } from "@/lib/calendar";
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from "@/lib/motion";
import { WeddingEvent } from "@/types/wedding";
import { OrnamentalDivider } from "../OrnamentalDivider";

interface UrduEventsSectionProps {
  events: WeddingEvent[];
  monogram: string;
}

export function UrduEventsSection({
  events,
  monogram,
}: UrduEventsSectionProps) {
  if (!events.length) return null;

  return (
    <section
      id="events"
      className="py-12 sm:py-18 px-5 border-t border-[#C9A86A]/15"
    >
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
          className="text-center mb-9 sm:mb-12"
        >
          <OrnamentalDivider label="شادی کی تقریبات" />
          <h2 className="font-urdu-display mt-3 text-3xl sm:text-4xl text-[#F5EFE6]">
            تقریبات اور مقامات
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {events.map((event, idx) => (
            <motion.article
              key={event.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{
                duration: 0.6,
                delay: idx * 0.06,
                ease: EDITORIAL_EASE,
              }}
              className="rounded-2xl border border-[#C9A86A]/22 bg-[#171412] p-5 sm:p-6 flex flex-col justify-between gap-5"
            >
              <div>
                <h3 className="font-urdu-display text-2xl sm:text-3xl text-[#C9A86A]">
                  {event.title}
                </h3>

                <div className="mt-4 space-y-2.5 font-urdu-body text-xs sm:text-sm text-[#F5EFE6]/85">
                  <div className="flex items-center gap-2.5">
                    <Calendar className="h-4 w-4 text-[#C9A86A] shrink-0" />
                    <span>{event.dateDisplay}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 text-[#C9A86A] shrink-0" />
                    <span>{event.timeDisplay}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <MapPin className="h-4 w-4 text-[#C9A86A] shrink-0" />
                    <span>{event.venueName}</span>
                  </div>
                </div>
              </div>

              {/* Clean Compact Action Buttons */}
              <div className="pt-4 border-t border-[#C9A86A]/15 flex items-center gap-2.5">
                <a
                  href={event.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-h-[44px] rounded-full border border-[#C9A86A]/35 bg-[#0D0B0A] px-3 py-2 font-urdu-body text-xs sm:text-sm text-[#F5EFE6] hover:border-[#C9A86A] hover:text-[#C9A86A] transition-colors flex items-center justify-center gap-1.5"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#C9A86A]" />
                  <span>نقشہ</span>
                </a>

                <button
                  type="button"
                  onClick={() => downloadEventIcs(event, monogram)}
                  className="flex-1 min-h-[44px] rounded-full bg-[#C9A86A] px-3 py-2 font-urdu-body text-xs sm:text-sm font-semibold text-[#0D0B0A] hover:bg-[#F5EFE6] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <CalendarPlus className="h-3.5 w-3.5" />
                  <span>کیلنڈر</span>
                </button>

                <a
                  href={buildGoogleCalendarUrl(event, monogram)}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Google Calendar"
                  aria-label={`${event.title} Google Calendar`}
                  className="min-h-[44px] min-w-[44px] rounded-full border border-[#C9A86A]/25 bg-[#0D0B0A] flex items-center justify-center text-[#C9A86A] hover:border-[#C9A86A] transition-colors font-ui text-xs"
                >
                  G
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
