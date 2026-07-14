import React from "react";
import { motion } from "framer-motion";

const SERVICES = [
  {
    title: "Branding",
    desc: "A distinct identity — name, story, and voice — that makes people remember you before they remember your competitors.",
  },
  {
    title: "Logo Design",
    desc: "A mark built for a signboard, a delivery bag, and a phone screen alike — simple enough to recognise at a glance.",
  },
  {
    title: "Social Media Marketing",
    desc: "Content calendars, reels, and community management that turn casual followers into regular customers.",
  },
  {
    title: "Photography & Videography",
    desc: "Food, product, and behind-the-counter shoots that make your stall or storefront look as good as it tastes.",
  },
  {
    title: "Website Development",
    desc: "Fast, mobile-first websites that let people find your menu, your location, and your story in seconds.",
  },
  {
    title: "Packaging Design",
    desc: "Boxes, wrappers, and labels that carry your brand from the counter to the customer's kitchen table.",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-ivory py-28 md:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl md:text-5xl text-ink leading-tight max-w-xl"
          >
            Everything a growing brand needs, under one roof.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="uppercase tracking-widest2 text-xs text-ink/50 md:max-w-[220px]"
          >
            What we do
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 border-t border-ink/10">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group relative border-b border-r border-ink/10 p-8 md:p-10 min-h-[220px] flex flex-col justify-between overflow-hidden"
            >
              <div className="absolute inset-0 bg-ink translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" />
              <h3 className="relative z-10 font-display text-2xl text-ink group-hover:text-white transition-colors duration-500">
                {s.title}
              </h3>
              <p className="relative z-10 text-sm text-ink/60 group-hover:text-white/70 leading-relaxed mt-6 transition-colors duration-500">
                {s.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
