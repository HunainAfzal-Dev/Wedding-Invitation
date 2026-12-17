"use client";

import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { FormEvent, useState } from "react";
import { EDITORIAL_EASE } from "@/lib/motion";
import { CoupleDetails } from "@/types/wedding";
import { MonogramCrest } from "../MonogramCrest";
import { OrnamentalDivider } from "../OrnamentalDivider";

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
      className="min-h-screen bg-[#0D0B0A] text-[#F5EFE6] flex flex-col items-center justify-center px-5 py-10 relative overflow-hidden"
    >
      {/* Subtle radial gold aura */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 35%, rgba(201, 168, 106, 0.08), transparent 60%)",
        }}
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
        className="relative z-10 w-full max-w-md rounded-3xl border border-[#C9A86A]/25 bg-[#171412] px-6 py-9 sm:px-8 sm:py-11 text-center shadow-[0_24px_70px_rgba(0,0,0,0.65)]"
      >
        {couple.blessingLine && (
          <p className="font-urdu-body text-base sm:text-lg text-[#C9A86A] mb-5">
            {couple.blessingLine}
          </p>
        )}

        <MonogramCrest monogram={couple.monogram} size="md" animateDraw />

        <h1 className="font-urdu-display mt-5 text-3xl sm:text-4xl text-[#F5EFE6]">
          خوش آمدید
        </h1>

        <p className="font-urdu-body mt-2 text-sm sm:text-base text-[#F5EFE6]/75">
          دعوت نامہ دیکھنے کے لیے براہِ کرم اپنا اسمِ گرامی درج کریں
        </p>

        <OrnamentalDivider className="my-6" />

        <form onSubmit={handleSubmit} className="space-y-4 text-right">
          <div>
            <label
              htmlFor="guest-name-input"
              className="block font-urdu-body text-xs sm:text-sm text-[#C9A86A] mb-2"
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
              className="w-full min-h-[52px] rounded-2xl border border-[#C9A86A]/30 bg-[#0D0B0A] px-4 py-3 font-urdu-body text-base text-[#F5EFE6] placeholder:text-[#F5EFE6]/35 focus:border-[#C9A86A] focus:outline-none transition-colors"
            />
          </div>

          {error && (
            <p className="font-urdu-body text-xs text-[#C9A86A]">{error}</p>
          )}

          <button
            type="submit"
            className="w-full min-h-[52px] rounded-full bg-[#C9A86A] text-[#0D0B0A] font-urdu-body text-base font-semibold hover:bg-[#F5EFE6] transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>آگے بڑھیں</span>
            <ArrowLeft className="h-4 w-4" />
          </button>
        </form>
      </motion.div>
    </div>
  );
}
