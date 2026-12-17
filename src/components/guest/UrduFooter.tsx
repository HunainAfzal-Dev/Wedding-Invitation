"use client";

import { Lock } from "lucide-react";
import Link from "next/link";
import { CoupleDetails } from "@/types/wedding";
import { MonogramCrest } from "../MonogramCrest";

export function UrduFooter({ couple }: { couple: CoupleDetails }) {
  return (
    <footer className="border-t border-[#C9A25B]/18 py-11 sm:py-14 px-6 sm:px-12">
      <div className="flex flex-col items-center text-center">
        <MonogramCrest monogram={couple.monogram} size="sm" />
        <p className="font-urdu-display mt-3 text-2xl text-[#F5EFE6]">
          {couple.brideName} <span className="text-[#C9A86A]">و</span>{" "}
          {couple.groomName}
        </p>
        <p className="font-urdu-body mt-1.5 text-xs sm:text-sm text-[#F5EFE6]/70 flex flex-wrap items-center justify-center gap-2">
          <span>آپ کی دعاؤں کے طلبگار</span>
          <span className="text-[#C9A86A]">•</span>
          <span dir="ltr" className="font-ui">
            {couple.weddingDateDisplay}
          </span>
        </p>

        <div className="mt-7 pt-5 border-t border-[#C9A86A]/12 w-full flex items-center justify-center">
          <Link
            href="/admin"
            className="inline-flex items-center gap-2 rounded-full border border-[#C9A86A]/25 bg-[#0D0B0A] px-4 py-2 font-urdu-body text-xs text-[#F5EFE6]/75 hover:border-[#C9A86A] hover:text-[#C9A86A] transition-colors"
          >
            <Lock className="h-3.5 w-3.5 text-[#C9A86A]" />
            <span>انتظامی پورٹل</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
