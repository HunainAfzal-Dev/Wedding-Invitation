"use client";

import { motion } from "framer-motion";
import { Calendar, MapPin } from "lucide-react";
import { EDITORIAL_EASE } from "@/lib/motion";
import { CoupleDetails } from "@/types/wedding";
import { MonogramCrest } from "../MonogramCrest";
import { OrnamentalDivider } from "../OrnamentalDivider";

interface UrduHeroSectionProps {
  guestName: string;
  couple: CoupleDetails;
  onChangeGuestName: () => void;
}

export function UrduHeroSection({
  guestName,
  couple,
  onChangeGuestName,
}: UrduHeroSectionProps) {
  return (
    <header className="relative pt-7 pb-12 sm:pt-10 sm:pb-16 px-5 sm:px-10">
      {/* Minimal Top Bar */}
      <div className="flex items-center justify-between gap-4 pb-6 border-b border-[#C9A86A]/18">
        <span className="font-urdu-body text-sm sm:text-base font-semibold text-[#C9A86A]">
          {couple.monogram}
        </span>

        <nav
          aria-label="دعوت نامہ نیویگیشن"
          className="flex items-center gap-4 sm:gap-7 font-urdu-body text-xs sm:text-sm text-[#F5EFE6]/80"
        >
          <a href="#story" className="hover:text-[#C9A86A] transition-colors py-1">
            ہماری کہانی
          </a>
          <a href="#events" className="hover:text-[#C9A86A] transition-colors py-1">
            تقریبات
          </a>
          <button
            type="button"
            onClick={onChangeGuestName}
            className="text-[#C9A86A] hover:text-[#F5EFE6] transition-colors cursor-pointer py-1"
          >
            نام تبدیل کریں
          </button>
        </nav>
      </div>

      {/* Personalized Urdu Greeting & Couple Hero */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
        className="mx-auto max-w-2xl pt-9 sm:pt-12 text-center flex flex-col items-center"
      >
        {couple.blessingLine && (
          <p className="font-urdu-body text-base sm:text-lg text-[#C9A86A] mb-5">
            {couple.blessingLine}
          </p>
        )}

        <MonogramCrest monogram={couple.monogram} size="lg" />

        {/* Respectful Guest Honorific */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.12, ease: EDITORIAL_EASE }}
          className="mt-6 inline-flex items-center rounded-full border border-[#C9A86A]/40 bg-[#0D0B0A] px-5 py-2 shadow-[0_6px_20px_rgba(0,0,0,0.45)]"
        >
          <span className="font-urdu-body text-sm sm:text-base text-[#C9A86A]">
            جناب {guestName} صاحب
          </span>
        </motion.div>

        <p className="font-urdu-body mt-5 text-xs sm:text-sm text-[#F5EFE6]/75">
          {couple.parentsLine}
        </p>

        {/* Couple Names */}
        <h1 className="font-urdu-display mt-2.5 text-4xl sm:text-6xl text-[#F5EFE6]">
          {couple.brideName}{" "}
          <span className="text-[#C9A86A] mx-1 sm:mx-2">و</span>{" "}
          {couple.groomName}
        </h1>

        <p className="font-urdu-body mt-4 max-w-lg text-sm sm:text-base text-[#F5EFE6]/80 leading-relaxed">
          {couple.invitationText}
        </p>

        <OrnamentalDivider className="my-7" />

        {/* Compact Date & Venue Summary Card */}
        <div className="w-full max-w-lg rounded-2xl border border-[#C9A86A]/25 bg-[#0D0B0A]/90 px-5 py-4 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-7 text-xs sm:text-sm shadow-[inset_0_1px_0_rgba(201,168,106,0.08)]">
          <div className="flex items-center gap-2 text-[#F5EFE6]">
            <Calendar className="h-4 w-4 text-[#C9A86A] shrink-0" />
            <span dir="ltr" className="font-ui font-medium tracking-wide">
              {couple.weddingDateDisplay}
            </span>
          </div>
          <span
            className="hidden sm:inline-block h-4 w-px bg-[#C9A86A]/25"
            aria-hidden="true"
          />
          <div className="flex items-center gap-2 text-[#F5EFE6]/85">
            <MapPin className="h-4 w-4 text-[#C9A86A] shrink-0" />
            <span className="font-urdu-body">
              {couple.mainVenue}، {couple.city}
            </span>
          </div>
        </div>
      </motion.div>
    </header>
  );
}
