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
      className="py-10 sm:py-14 px-6 sm:px-12 border-t border-[#C9A25B]/18"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_CONFIG}
        transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
        className="text-center mb-8 sm:mb-10"
      >
        <OrnamentalDivider label="شادی کی تقریبات" />
        <h2 className="font-urdu-display mt-3 text-3xl sm:text-4xl text-[#F5EFE6]">
          تقریبات اور مقامات
        </h2>
      </motion.div>

      <div
        className={`grid grid-cols-1 gap-4 sm:gap-5 ${
          events.length === 3
            ? "sm:grid-cols-2 lg:grid-cols-3"
            : "sm:grid-cols-2"
        }`}
      >
        {events.map((event, idx) => {
          const hasMap = Boolean(event.mapUrl?.trim());
          const hasCalendar = Boolean(event.isoStart?.trim());

          return (
            <motion.article
              key={event.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{
                duration: 0.6,
                delay: idx * 0.08,
                ease: EDITORIAL_EASE,
              }}
              whileHover={{ y: -2 }}
              className="rounded-2xl border border-[#C9A86A]/22 hover:border-[#C9A86A]/45 bg-[#0D0B0A]/90 p-5 sm:p-6 flex flex-col justify-between gap-5 transition-colors shadow-[0_10px_30px_rgba(0,0,0,0.35)]"
            >
              <div>
                <h3 className="font-urdu-display text-2xl sm:text-3xl text-[#C9A86A]">
                  {event.title}
                </h3>

                <div className="mt-4 space-y-2.5 text-xs sm:text-sm text-[#F5EFE6]/85">
                  <div className="flex items-center gap-2.5">
                    <Calendar className="h-4 w-4 text-[#C9A86A] shrink-0" />
                    <span className="font-urdu-body">{event.dateDisplay}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 text-[#C9A86A] shrink-0" />
                    <span className="font-urdu-body">{event.timeDisplay}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <MapPin className="h-4 w-4 text-[#C9A86A] shrink-0" />
                    <span className="font-urdu-body">{event.venueName}</span>
                  </div>
                </div>
              </div>

              {(hasMap || hasCalendar) && (
                <div className="pt-4 border-t border-[#C9A86A]/15 flex items-center gap-2.5">
                  {hasMap && (
                    <a
                      href={event.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 min-h-[44px] rounded-full border border-[#C9A86A]/35 bg-[#171412] px-3 py-2 font-urdu-body text-xs sm:text-sm text-[#F5EFE6] hover:border-[#C9A86A] hover:text-[#C9A86A] transition-colors flex items-center justify-center gap-1.5"
                    >
                      <MapPin className="h-3.5 w-3.5 text-[#C9A86A]" />
                      <span>نقشہ</span>
                    </a>
                  )}

                  {hasCalendar && (
                    <>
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
                        className="min-h-[44px] min-w-[44px] rounded-full border border-[#C9A86A]/25 bg-[#171412] flex items-center justify-center text-[#C9A86A] hover:border-[#C9A86A] transition-colors font-ui text-xs"
                      >
                        G
                      </a>
                    </>
                  )}
                </div>
              )}
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
