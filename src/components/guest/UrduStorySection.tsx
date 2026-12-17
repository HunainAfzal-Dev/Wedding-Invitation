"use client";

import { motion } from "framer-motion";
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from "@/lib/motion";
import { StoryMilestone } from "@/types/wedding";
import { OrnamentalDivider } from "../OrnamentalDivider";

export function UrduStorySection({ story }: { story: StoryMilestone[] }) {
  if (!story.length) return null;

  return (
    <section
      id="story"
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
          <OrnamentalDivider label="سفرِ محبت" />
          <h2 className="font-urdu-display mt-3 text-3xl sm:text-4xl text-[#F5EFE6]">
            ہماری کہانی
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {story.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{
                duration: 0.6,
                delay: idx * 0.06,
                ease: EDITORIAL_EASE,
              }}
              className="rounded-2xl border border-[#C9A86A]/22 bg-[#171412] p-5 sm:p-6 flex flex-col justify-between"
            >
              <div>
                <span className="inline-block rounded-full border border-[#C9A86A]/35 bg-[#0D0B0A] px-3.5 py-0.5 font-urdu-body text-xs text-[#C9A86A]">
                  {item.year}
                </span>
                <h3 className="font-urdu-display mt-3 text-xl sm:text-2xl text-[#F5EFE6]">
                  {item.title}
                </h3>
                <p className="font-urdu-body mt-1.5 text-xs sm:text-sm text-[#F5EFE6]/75">
                  {item.note}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
