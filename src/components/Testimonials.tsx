"use client";

import { motion } from "framer-motion";
import TiltCard from "./ui/TiltCard";
import { useI18n } from "@/lib/i18n";

export default function Testimonials() {
  const { t, testimonials } = useI18n();

  return (
    <section id="testimonials" className="snap-section relative z-10 min-h-screen flex items-center px-6 py-32 md:py-0">
      <div className="max-w-5xl mx-auto w-full">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="font-display text-sm text-accent tracking-wide mb-4"
        >
          {t.testimonials.eyebrow}
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-semibold text-[clamp(2.2rem,5vw,3.6rem)] mb-14"
        >
          {t.testimonials.heading}
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((item, i) => {
            const isFilled = Boolean(item.quote);
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                <TiltCard
                  className={`p-8 rounded-[20px] border h-full flex flex-col ${
                    isFilled
                      ? "border-border bg-surface hover:border-accent/40 transition-colors"
                      : "border-dashed border-border/70 bg-transparent"
                  }`}
                >
                  <span className={`text-2xl mb-4 ${isFilled ? "text-accent" : "text-text-faint"}`} aria-hidden>
                    “
                  </span>
                  <p
                    className={`flex-1 text-[0.95rem] leading-relaxed mb-6 ${
                      isFilled ? "text-text-dim" : "text-text-faint italic"
                    }`}
                  >
                    {item.quote ?? t.testimonials.placeholderQuote}
                  </p>
                  <div>
                    <p className={`font-display text-sm font-semibold ${isFilled ? "text-text" : "text-text-faint"}`}>
                      {item.name ?? t.testimonials.placeholderName}
                    </p>
                    <p className="text-xs text-text-faint mt-0.5">
                      {isFilled ? [item.role, item.company].filter(Boolean).join(" · ") : t.testimonials.placeholderRole}
                    </p>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
