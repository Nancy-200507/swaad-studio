import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/**
 * Signature moment: a scroll-driven wipe that turns a plain, uncredited
 * street stall into a fully branded one — the literal promise of the
 * agency, staged as the one bold interaction on the page.
 */
export default function Transformation() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.75", "end 0.25"],
  });

  const wipe = useTransform(scrollYProgress, [0.1, 0.75], ["0%", "100%"]);
  const labelOpacityBefore = useTransform(scrollYProgress, [0.1, 0.35], [1, 0]);
  const labelOpacityAfter = useTransform(scrollYProgress, [0.5, 0.75], [0, 1]);

  return (
    <section id="about" ref={ref} className="relative bg-ink py-28 md:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="mb-16 max-w-2xl">
          <p className="uppercase tracking-widest2 text-xs text-rose font-semibold mb-5">
            The Transformation
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-white leading-tight">
            From an unnamed stall to a brand people line up for.
          </h2>
          <p className="mt-6 text-white/60 leading-relaxed">
            Scroll to watch what happens when a local vendor gets a name,
            a mark, a colour palette, and a camera pointed at their food.
            This is the shift we design for, every single time.
          </p>
        </div>

        <div className="relative w-full aspect-[16/10] md:aspect-[21/9] overflow-hidden rounded-sm">
          {/* AFTER image (branded) — full base layer */}
          <img
            src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=1600&auto=format&fit=crop"
            alt="Branded street food stall with signage, packaging, and consistent colours — placeholder, replace with client after-photo"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />

          {/* BEFORE image (plain) — wiped away on scroll */}
          <motion.div
            style={{ width: wipe }}
            className="absolute inset-y-0 left-0 overflow-hidden"
          >
            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1600&auto=format&fit=crop"
              alt="Plain, unbranded street food stall before styling — placeholder, replace with client before-photo"
              className="absolute inset-0 h-full object-cover grayscale contrast-125"
              style={{ width: "min(100vw, 1600px)", maxWidth: "none" }}
            />
          </motion.div>

          {/* Divider line */}
          <motion.div
            style={{ left: wipe }}
            className="absolute inset-y-0 w-[2px] bg-rose shadow-[0_0_20px_2px_rgba(183,110,121,0.6)]"
          />

          {/* Labels */}
          <motion.span
            style={{ opacity: labelOpacityBefore }}
            className="absolute top-6 left-6 text-white/80 text-xs uppercase tracking-widest2 bg-black/30 backdrop-blur-sm px-4 py-2"
          >
            Before &mdash; just a stall
          </motion.span>
          <motion.span
            style={{ opacity: labelOpacityAfter }}
            className="absolute top-6 right-6 text-white text-xs uppercase tracking-widest2 bg-rose px-4 py-2"
          >
            After &mdash; a brand
          </motion.span>
        </div>
      </div>
    </section>
  );
}
