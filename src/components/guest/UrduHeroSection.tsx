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
    <header className="relative pt-6 pb-14 sm:pt-10 sm:pb-20 px-5">
      {/* Minimal Top Bar */}
      <div className="mx-auto max-w-4xl flex items-center justify-between gap-4 pb-8 border-b border-[#C9A86A]/15">
        <span className="font-urdu-body text-sm sm:text-base font-semibold text-[#C9A86A]">
          {couple.monogram}
        </span>

        <nav
          aria-label="دعوت نامہ نیویگیشن"
          className="flex items-center gap-5 sm:gap-7 font-urdu-body text-xs sm:text-sm text-[#F5EFE6]/80"
        >
          <a href="#story" className="hover:text-[#C9A86A] transition-colors">
            ہماری کہانی
          </a>
          <a href="#events" className="hover:text-[#C9A86A] transition-colors">
            تقریبات
          </a>
          <button
            type="button"
            onClick={onChangeGuestName}
            className="text-[#C9A86A] hover:text-[#F5EFE6] transition-colors cursor-pointer"
          >
            نام تبدیل کریں
          </button>
        </nav>
      </div>

      {/* Personalized Urdu Greeting & Couple Hero */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
        className="mx-auto max-w-2xl pt-10 sm:pt-14 text-center flex flex-col items-center"
      >
        {couple.blessingLine && (
          <p className="font-urdu-body text-base sm:text-lg text-[#C9A86A] mb-5">
            {couple.blessingLine}
          </p>
        )}

        <MonogramCrest monogram={couple.monogram} size="lg" />

        {/* Respectful Guest Honorific */}
        <div className="mt-7 inline-flex items-center rounded-full border border-[#C9A86A]/35 bg-[#171412] px-5 py-2">
          <span className="font-urdu-body text-sm sm:text-base text-[#C9A86A]">
            جناب {guestName} صاحب
          </span>
        </div>

        <p className="font-urdu-body mt-5 text-xs sm:text-sm text-[#F5EFE6]/70">
          {couple.parentsLine}
        </p>

        {/* Couple Names */}
        <h1 className="font-urdu-display mt-3 text-4xl sm:text-6xl text-[#F5EFE6]">
          {couple.brideName}{" "}
          <span className="text-[#C9A86A] mx-1 sm:mx-2">و</span>{" "}
          {couple.groomName}
        </h1>

        <p className="font-urdu-body mt-4 max-w-lg text-sm sm:text-base text-[#F5EFE6]/80 leading-relaxed">
          {couple.invitationText}
        </p>

        <OrnamentalDivider className="my-7" />

        {/* Compact Date & Venue Summary Card */}
        <div className="w-full max-w-lg rounded-2xl border border-[#C9A86A]/22 bg-[#171412] px-5 py-4 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-7 text-xs sm:text-sm">
          <div className="flex items-center gap-2 text-[#F5EFE6]">
            <Calendar className="h-4 w-4 text-[#C9A86A] shrink-0" />
            <span className="font-urdu-body">{couple.weddingDateDisplay}</span>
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
