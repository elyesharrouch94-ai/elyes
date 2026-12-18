"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { introVideo } from "@/lib/data";
import { useI18n } from "@/lib/i18n";

export default function IntroVideo() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const hasVideo = Boolean(introVideo.src);

  return (
    <>
      <button
        type="button"
        data-cursor-hover
        disabled={!hasVideo}
        onClick={() => hasVideo && setOpen(true)}
        aria-label={hasVideo ? t.hero.watchIntro : t.hero.introComingSoon}
        className={`group relative inline-flex items-center gap-3 pl-3 pr-5 py-3 rounded-full border transition-colors ${
          hasVideo
            ? "border-border bg-surface hover:border-accent/40 cursor-pointer"
            : "border-dashed border-border/70 bg-transparent cursor-default"
        }`}
      >
        <span
          className="relative shrink-0 w-9 h-9 rounded-full flex items-center justify-center overflow-hidden"
          style={
            introVideo.poster
              ? { backgroundImage: `url(${introVideo.poster})`, backgroundSize: "cover", backgroundPosition: "center" }
              : { background: "var(--surface-hover)" }
          }
        >
          <span
            className="flex items-center justify-center w-[26px] h-[26px] rounded-full"
            style={{ background: hasVideo ? "var(--accent)" : "transparent" }}
          >
            <svg width="11" height="11" viewBox="0 0 24 24" fill={hasVideo ? "var(--on-accent)" : "var(--text-faint)"} aria-hidden>
              <path d="M7 5.5v13l11-6.5z" />
            </svg>
          </span>
        </span>
        <span className={`text-sm font-medium ${hasVideo ? "text-text" : "text-text-faint"}`}>
          {hasVideo ? t.hero.watchIntro : t.hero.introComingSoon}
        </span>
      </button>

      <AnimatePresence>
        {open && hasVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/85 backdrop-blur-sm flex items-center justify-center p-6"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              style={{ aspectRatio: introVideo.aspect }}
              className="relative w-full max-w-2xl rounded-[20px] overflow-hidden border border-white/15 bg-black"
            >
              <video
                src={introVideo.src ?? undefined}
                poster={introVideo.poster ?? undefined}
                controls
                autoPlay
                playsInline
                className="h-full w-full object-contain"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t.nav.closeMenu}
                data-cursor-hover
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/60 border border-white/20 flex items-center justify-center text-white"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
