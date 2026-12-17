"use client";

import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { FormEvent, useState } from "react";
import { EDITORIAL_EASE } from "@/lib/motion";
import { CoupleDetails } from "@/types/wedding";
import { MonogramCrest } from "../MonogramCrest";
import { OrnamentalDivider } from "../OrnamentalDivider";
import { RoyalFloralCorners } from "./LuxuryCardCanvas";

interface NameEntryScreenProps {
  couple: CoupleDetails;
  initialName?: string;
  onSubmitName: (name: string) => void;
}

export function NameEntryScreen({
  couple,
  initialName = "",
  onSubmitName,
}: NameEntryScreenProps) {
  const [name, setName] = useState(initialName);
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError("براہِ کرم اپنا نام درج کریں۔");
      return;
    }
    setError("");
    onSubmitName(trimmed);
  };

  return (
    <div
      dir="rtl"
      lang="ur"
      className="min-h-screen card-backdrop-pattern text-[#F3EFE6] flex flex-col items-center justify-center px-4 py-8 relative overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
        className="luxury-card-frame relative z-20 w-full max-w-md rounded-[26px] px-7 py-10 sm:px-10 sm:py-12 text-center overflow-hidden"
      >
        {/* Double hairline inner border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 rounded-[18px] border border-[#C9A25B]/22"
        />

        {/* Intricate 4-corner floral flourishes */}
        <RoyalFloralCorners size="sm" />

        <div className="relative z-10">
          {couple.blessingLine && (
            <p className="font-urdu-body text-base sm:text-lg text-[#C9A25B] mb-5">
              {couple.blessingLine}
            </p>
          )}

          <MonogramCrest monogram={couple.monogram} size="md" animateDraw />

          <h1 className="font-urdu-display mt-5 text-3xl sm:text-4xl text-[#F3EFE6]">
            خوش آمدید
          </h1>

          <p className="font-urdu-body mt-2 text-sm sm:text-base text-[#F3EFE6]/75">
            دعوت نامہ دیکھنے کے لیے براہِ کرم اپنا اسمِ گرامی درج کریں
          </p>

          <OrnamentalDivider className="my-6" />

          <form onSubmit={handleSubmit} className="space-y-4 text-right">
            <div>
              <label
                htmlFor="guest-name-input"
                className="block font-urdu-body text-xs sm:text-sm text-[#C9A25B] mb-2"
              >
                آپ کا نام
              </label>
              <input
                id="guest-name-input"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError("");
                }}
                placeholder="مثلاً: احمد علی"
                autoFocus
                maxLength={60}
                className="w-full min-h-[52px] rounded-2xl border border-[#C9A25B]/30 bg-[#0E0D0C] px-4 py-3 font-urdu-body text-base text-[#F3EFE6] placeholder:text-[#F3EFE6]/35 focus:border-[#C9A25B] focus:outline-none transition-colors"
              />
            </div>

            {error && (
              <p className="font-urdu-body text-xs text-[#C9A25B]">{error}</p>
            )}

            <button
              type="submit"
              className="w-full min-h-[52px] rounded-full bg-[#C9A25B] text-[#0E0D0C] font-urdu-body text-base font-semibold hover:bg-[#F3EFE6] transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>آگے بڑھیں</span>
              <ArrowLeft className="h-4 w-4" />
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
