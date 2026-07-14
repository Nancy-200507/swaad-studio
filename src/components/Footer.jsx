import React from "react";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-ink pt-20 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid md:grid-cols-12 gap-12 pb-16">
          <div className="md:col-span-5">
            <Logo dark />
            <p className="mt-6 text-white/50 max-w-xs leading-relaxed text-sm">
              A branding studio for local food businesses and street
              vendors ready to become the name everyone recommends.
            </p>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <p className="uppercase tracking-widest2 text-xs text-white/40 mb-5">
              Explore
            </p>
            <ul className="flex flex-col gap-3 text-white/70 text-sm">
              <li><a href="#home" className="hover:text-rose transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-rose transition-colors">About</a></li>
              <li><a href="#services" className="hover:text-rose transition-colors">Services</a></li>
              <li><a href="#portfolio" className="hover:text-rose transition-colors">Portfolio</a></li>
              <li><a href="#contact" className="hover:text-rose transition-colors">Contact</a></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="uppercase tracking-widest2 text-xs text-white/40 mb-5">
              Get in Touch
            </p>
            <ul className="flex flex-col gap-3 text-white/70 text-sm">
              <li>
                <a href="mailto:hello@swaadstudio.com" className="hover:text-rose transition-colors">
                  hello@swaadstudio.com
                </a>
              </li>
              <li>
                <a href="tel:+911234567890" className="hover:text-rose transition-colors">
                  +91 12345 67890
                </a>
              </li>
              <li className="flex gap-4 mt-2">
                <a href="#" aria-label="Instagram" className="hover:text-rose transition-colors">Instagram</a>
                <a href="#" aria-label="LinkedIn" className="hover:text-rose transition-colors">LinkedIn</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col-reverse md:flex-row items-center justify-between gap-6">
          <p className="text-white/40 text-xs">
            &copy; {new Date().getFullYear()} Swaad Studio. All rights reserved.
          </p>
          <p className="font-display italic text-rose text-lg tracking-wide">
            Unite. Create. Serve.
          </p>
        </div>
      </div>
    </footer>
  );
}
