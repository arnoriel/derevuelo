import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  const footerLinks = {
    Solutions: ["Strategic Advisory", "Business Transformation", "Growth Solutions", "Performance Audit"],
    Company: ["About Us", "Our Cases", "Careers", "Press"],
    Contact: ["hello@derevuelo.com", "+1 (800) 000-0000", "New York, NY", "London, UK"],
  };

  return (
    <footer className="bg-dark-800 border-t border-white/5 relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] rounded-full opacity-[0.04] pointer-events-none"
        style={{ background: "radial-gradient(ellipse, #3dff6e, transparent)" }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Top */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 py-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="text-white font-extrabold text-2xl tracking-tight">
              dere<span className="text-accent">vuelo</span>
            </Link>
            <p className="text-white/40 text-sm mt-4 leading-relaxed max-w-xs">
              Elevating organizations through strategic insight and transformative consulting.
            </p>
            <div className="flex gap-4 mt-6">
              {["in", "tw", "fb"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:border-accent hover:text-accent transition-all duration-200 text-xs font-bold"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <p className="section-label mb-5">{category}</p>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <span className="text-white/45 hover:text-white/80 text-sm cursor-pointer transition-colors duration-200">
                      {link}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="border-t border-white/5 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            © {year} Derevuelo. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-white/30 hover:text-white/60 text-xs transition-colors duration-200"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
