"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { INITIAL_WEDDING_CONFIG } from "@/data/seed";
import {
  fetchPublicWeddingConfig,
  getStoredGuestName,
  logGuestNameVisit,
  PublicWeddingConfig,
  readPublicCache,
  setStoredGuestName,
  StorageSource,
} from "@/lib/wedding-service";
import { AmbientParticles } from "../AmbientParticles";
import { DraggableRopeReveal } from "./DraggableRopeReveal";
import { LuxuryCardCanvas } from "./LuxuryCardCanvas";
import { NameEntryScreen } from "./NameEntryScreen";
import { UrduEventsSection } from "./UrduEventsSection";
import { UrduFooter } from "./UrduFooter";
import { UrduHeroSection } from "./UrduHeroSection";
import { UrduStorySection } from "./UrduStorySection";

type FlowStage = "name-entry" | "rope-reveal" | "invitation";

export function WeddingInvitationApp({
  initialConfig,
  initialSource = "seed",
}: {
  initialConfig: PublicWeddingConfig;
  initialSource?: StorageSource;
}) {
  const [config, setConfig] = useState<PublicWeddingConfig>(initialConfig);
  const [guestName, setGuestName] = useState<string>("");
  const [stage, setStage] = useState<FlowStage>("name-entry");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const savedName = getStoredGuestName();
    if (savedName) {
      setGuestName(savedName);
      setStage("rope-reveal");
    }

    // If SSR returned fallback seed while local browser holds saved edits, keep saved edits immediately
    if (initialSource === "seed") {
      const cached = readPublicCache();
      if (cached && cached.updatedAt !== INITIAL_WEDDING_CONFIG.updatedAt) {
        setConfig(cached);
      }
    }

    setHydrated(true);

    fetchPublicWeddingConfig()
      .then((fresh) => setConfig(fresh))
      .catch(() => {});
  }, [initialSource]);

  const handleNameSubmit = (enteredName: string) => {
    setGuestName(enteredName);
    setStoredGuestName(enteredName);
    logGuestNameVisit(enteredName);
    setStage("rope-reveal");
  };

  const handleChangeName = () => {
    setStage("name-entry");
  };

  if (!hydrated) {
    return <div className="min-h-screen bg-[#0D0B0A]" />;
  }

  return (
    <div
      dir="rtl"
      lang="ur"
      className="relative min-h-screen bg-[#0D0B0A] text-[#F5EFE6]"
    >
      <AmbientParticles />

      {stage === "name-entry" && (
        <NameEntryScreen
          couple={config.couple}
          initialName={guestName}
          onSubmitName={handleNameSubmit}
        />
      )}

      {stage !== "name-entry" && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <LuxuryCardCanvas>
              <UrduHeroSection
                guestName={guestName}
                couple={config.couple}
                onChangeGuestName={handleChangeName}
              />

              <main>
                <UrduStorySection story={config.story} />
                <UrduEventsSection
                  events={config.events}
                  monogram={config.couple.monogram}
                />
              </main>

              <UrduFooter couple={config.couple} />
            </LuxuryCardCanvas>
          </motion.div>

          <AnimatePresence>
            {stage === "rope-reveal" && (
              <DraggableRopeReveal
                guestName={guestName}
                couple={config.couple}
                onRevealComplete={() => setStage("invitation")}
              />
            )}
          </AnimatePresence>
        </>
      )}
    </div>
  );
}
