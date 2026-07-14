import React from "react";
import { motion } from "framer-motion";

const PROJECTS = [
  {
    name: "Chai Adda",
    category: "Branding · Packaging",
    image:
      "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Bombay Bites",
    category: "Social Media · Photography",
    image:
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Rolls & Co.",
    category: "Logo · Website",
    image:
      "https://images.unsplash.com/photo-1601924582970-9238bcb495d9?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "The Chaat Project",
    category: "Full Brand Identity",
    image:
      "https://images.unsplash.com/photo-1606491956689-2ea866880c84?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Mumbai Munchies",
    category: "Videography · Social",
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Nukkad Naan",
    category: "Packaging · Photography",
    image:
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="bg-cream py-28 md:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl md:text-5xl text-ink leading-tight max-w-xl"
          >
            Brands we've helped build.
          </motion.h2>
          <p className="uppercase tracking-widest2 text-xs text-ink/50 md:max-w-[220px]">
            Selected Work
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {PROJECTS.map((p, i) => (
            <motion.a
              key={p.name}
              href="#contact"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group block"
            >
              <div className="relative overflow-hidden aspect-[4/5]">
                <img
                  src={p.image}
                  alt={`${p.name} branding project — placeholder image, replace with real project photo`}
                  className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/20 transition-colors duration-500" />
                <div className="absolute inset-x-0 bottom-0 p-5 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <span className="inline-block bg-white text-ink text-xs uppercase tracking-widest2 px-4 py-2">
                    View Case Study
                  </span>
                </div>
              </div>
              <div className="mt-4 flex items-baseline justify-between">
                <h3 className="font-display text-xl text-ink">{p.name}</h3>
                <span className="text-xs text-ink/50">{p.category}</span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
