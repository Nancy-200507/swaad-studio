import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const TESTIMONIALS = [
  {
    quote:
      "Before Swaad Studio, we were just another samosa stall. Now people tag us on Instagram before they even taste the food.",
    name: "Rajesh Patil",
    role: "Owner, Chai Adda",
  },
  {
    quote:
      "They redesigned our packaging and rebuilt our menu photos in a week. Our delivery orders doubled the same month.",
    name: "Farah Sheikh",
    role: "Founder, Bombay Bites",
  },
  {
    quote:
      "I didn't think a roll stall needed a website. Now it's the first thing customers pull up to check today's specials.",
    name: "Vikram Salvi",
    role: "Owner, Rolls & Co.",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="bg-ivory py-28 md:py-36">
      <div className="max-w-4xl mx-auto px-6 lg:px-10 text-center">
        <p className="uppercase tracking-widest2 text-xs text-rose font-semibold mb-10">
          What Our Clients Say
        </p>

        <div className="relative min-h-[220px] md:min-h-[180px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 flex flex-col items-center justify-center"
            >
              <p className="font-display text-2xl md:text-3xl text-ink leading-snug italic">
                "{TESTIMONIALS[index].quote}"
              </p>
              <p className="mt-8 text-sm text-ink/60">
                <span className="text-ink font-semibold">
                  {TESTIMONIALS[index].name}
                </span>{" "}
                &middot; {TESTIMONIALS[index].role}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-center gap-3 mt-10">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Show testimonial ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === index ? "w-8 bg-rose" : "w-1.5 bg-ink/20"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
