"use client";

import { Lock } from "lucide-react";
import Link from "next/link";
import { CoupleDetails } from "@/types/wedding";
import { MonogramCrest } from "../MonogramCrest";

export function UrduFooter({ couple }: { couple: CoupleDetails }) {
  return (
    <footer className="border-t border-[#C9A86A]/15 bg-[#0D0B0A] py-12 px-5">
      <div className="mx-auto max-w-4xl flex flex-col items-center text-center">
        <MonogramCrest monogram={couple.monogram} size="sm" />
        <p className="font-urdu-display mt-3 text-2xl text-[#F5EFE6]">
          {couple.brideName} <span className="text-[#C9A86A]">و</span>{" "}
          {couple.groomName}
        </p>
        <p className="font-urdu-body mt-1 text-xs sm:text-sm text-[#F5EFE6]/65">
          آپ کی دعاؤں کے طلبگار • {couple.weddingDateDisplay}
        </p>

        <div className="mt-7 pt-5 border-t border-[#C9A86A]/12 w-full flex items-center justify-center">
          <Link
            href="/admin"
            className="inline-flex items-center gap-2 rounded-full border border-[#C9A86A]/25 bg-[#171412] px-4 py-2 font-urdu-body text-xs text-[#F5EFE6]/70 hover:border-[#C9A86A] hover:text-[#C9A86A] transition-colors"
          >
            <Lock className="h-3.5 w-3.5 text-[#C9A86A]" />
            <span>انتظامی پورٹل</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
