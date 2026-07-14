import React from "react";
import { motion } from "framer-motion";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const item = {
  hidden: { y: 28, opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-32 pb-20 bg-ivory"
    >
      {/* Ambient rose glow */}
      <div className="pointer-events-none absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full bg-rose/20 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 left-0 w-[380px] h-[380px] rounded-full bg-rose/10 blur-[100px]" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative max-w-7xl mx-auto px-6 lg:px-10 w-full grid lg:grid-cols-12 gap-10 items-end"
      >
        <div className="lg:col-span-9">
          <motion.p
            variants={item}
            className="uppercase tracking-widest2 text-xs md:text-sm text-rose font-semibold mb-6"
          >
            Branding Studio for Local Legends
          </motion.p>

          <motion.h1
            variants={item}
            className="font-display text-ink leading-[0.98] text-[13vw] sm:text-6xl md:text-7xl lg:text-[5.6rem] tracking-tight"
          >
            We Turn Local Brands
            <br />
            Into{" "}
            <span className="italic text-rose">Local Legends.</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-8 max-w-xl text-base md:text-lg text-ink/70 leading-relaxed"
          >
            We help local food businesses and street vendors become
            memorable brands through branding, social media, photography,
            and websites.
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-ink text-white px-8 py-4 text-sm font-medium tracking-wide transition-all duration-300 hover:bg-rose"
            >
              Book Free Consultation
              <span aria-hidden>→</span>
            </a>
            <a
              href="#portfolio"
              className="inline-flex items-center gap-2 border border-ink/30 text-ink px-8 py-4 text-sm font-medium tracking-wide transition-all duration-300 hover:border-ink"
            >
              View Our Work
            </a>
          </motion.div>
        </div>

        <motion.div
          variants={item}
          className="lg:col-span-3 hidden lg:flex flex-col items-end gap-2 pb-2"
        >
          <div className="w-full h-px bg-ink/15 mb-4" />
          <p className="text-xs uppercase tracking-widest2 text-ink/50 text-right">
            Branding &middot; Social &middot; Photography &middot; Web
          </p>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[11px] uppercase tracking-widest2 text-ink/40">
          Scroll
        </span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="w-px h-8 bg-ink/30"
        />
      </motion.div>
    </section>
  );
}
