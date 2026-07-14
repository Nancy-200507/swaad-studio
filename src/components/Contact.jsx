import React, { useState } from "react";
import { motion } from "framer-motion";

const WHATSAPP_NUMBER = "911234567890"; // replace with your real WhatsApp business number

export default function Contact() {
  const [form, setForm] = useState({ name: "", business: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Wire this up to your form backend / email service of choice.
    setSubmitted(true);
  };

  return (
    <section id="contact" className="bg-ink py-28 md:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-16">
        <div className="lg:col-span-5">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="uppercase tracking-widest2 text-xs text-rose font-semibold mb-6"
          >
            Let's Work Together
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="font-display text-4xl md:text-5xl text-white leading-tight"
          >
            Ready to become a local legend?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 text-white/60 leading-relaxed max-w-sm"
          >
            Tell us a little about your business and we'll get back to you
            within one business day with next steps for your free
            consultation.
          </motion.p>

          <motion.a
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.15 }}
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
              "Hi Swaad Studio! I'd like to book a free branding consultation."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center gap-3 bg-[#25D366] text-ink font-semibold px-7 py-4 text-sm tracking-wide transition-transform duration-300 hover:scale-[1.03]"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.29-1.39a9.9 9.9 0 0 0 4.75 1.21h.01c5.46 0 9.9-4.45 9.9-9.91C21.96 6.45 17.5 2 12.04 2zm5.8 14.03c-.24.68-1.4 1.3-1.93 1.38-.5.08-1.12.11-1.8-.11-.42-.13-.96-.31-1.65-.6-2.9-1.25-4.8-4.17-4.94-4.36-.14-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.02-2.41.27-.28.58-.35.78-.35.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .9 2.14.07.14.12.31.02.5-.09.2-.14.31-.27.48-.14.17-.29.37-.41.5-.14.14-.28.29-.12.57.16.28.71 1.17 1.53 1.9 1.05.93 1.94 1.22 2.22 1.36.28.14.44.12.6-.07.16-.2.68-.79.86-1.06.18-.28.36-.23.6-.14.24.09 1.55.73 1.81.86.27.14.44.2.5.32.07.11.07.66-.17 1.34z" />
            </svg>
            Chat on WhatsApp
          </motion.a>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="lg:col-span-7 bg-ivory p-8 md:p-12"
        >
          {submitted ? (
            <div className="h-full min-h-[320px] flex flex-col items-center justify-center text-center gap-4">
              <span className="text-rose text-4xl">&#10003;</span>
              <h3 className="font-display text-2xl text-ink">
                Thanks — we've got it.
              </h3>
              <p className="text-ink/60 max-w-xs">
                We'll reach out on {form.email || "your email"} within one
                business day.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-6">
              <label className="flex flex-col gap-2 text-sm text-ink/70">
                Name
                <input
                  required
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="border-b border-ink/20 bg-transparent py-3 text-ink placeholder:text-ink/30 focus:border-rose transition-colors outline-none"
                />
              </label>

              <label className="flex flex-col gap-2 text-sm text-ink/70">
                Business Name
                <input
                  type="text"
                  name="business"
                  value={form.business}
                  onChange={handleChange}
                  placeholder="e.g. Chai Adda"
                  className="border-b border-ink/20 bg-transparent py-3 text-ink placeholder:text-ink/30 focus:border-rose transition-colors outline-none"
                />
              </label>

              <label className="flex flex-col gap-2 text-sm text-ink/70 sm:col-span-2">
                Email
                <input
                  required
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="border-b border-ink/20 bg-transparent py-3 text-ink placeholder:text-ink/30 focus:border-rose transition-colors outline-none"
                />
              </label>

              <label className="flex flex-col gap-2 text-sm text-ink/70 sm:col-span-2">
                What do you need help with?
                <textarea
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us about your business..."
                  className="border-b border-ink/20 bg-transparent py-3 text-ink placeholder:text-ink/30 focus:border-rose transition-colors outline-none resize-none"
                />
              </label>

              <button
                type="submit"
                className="sm:col-span-2 mt-4 inline-flex items-center justify-center gap-2 bg-ink text-white px-8 py-4 text-sm font-medium tracking-wide transition-all duration-300 hover:bg-rose w-full sm:w-fit"
              >
                Book Free Consultation
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
