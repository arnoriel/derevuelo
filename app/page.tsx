"use client";

import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

/* ─────────────────────────────
   Scroll Reveal Hook
───────────────────────────── */
function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

/* ─────────────────────────────
   Corner Bracket Decoration
───────────────────────────── */
function CornerBrackets({ color = "rgba(61,255,110,0.4)", size = 14 }: { color?: string; size?: number }) {
  const s = `${size}px`;
  const thickness = "1.5px";
  const style = (top?: boolean, left?: boolean) => ({
    position: "absolute" as const,
    width: s,
    height: s,
    borderTop: top ? `${thickness} solid ${color}` : "none",
    borderBottom: !top ? `${thickness} solid ${color}` : "none",
    borderLeft: left ? `${thickness} solid ${color}` : "none",
    borderRight: !left ? `${thickness} solid ${color}` : "none",
    top: top ? "12px" : "auto",
    bottom: !top ? "12px" : "auto",
    left: left ? "12px" : "auto",
    right: !left ? "12px" : "auto",
  });
  return (
    <>
      <span style={style(true, true)} />
      <span style={style(true, false)} />
      <span style={style(false, true)} />
      <span style={style(false, false)} />
    </>
  );
}

/* ─────────────────────────────
   Hero Section
───────────────────────────── */
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-dark overflow-hidden">

      {/* ── YouTube Aurora Background Video ── */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            height: "max(100%, 100vh, 56.25vw)",
            aspectRatio: "16/9",
            transform: "translate(-50%, -50%)",
          }}
        >
          <iframe
            src="https://www.youtube.com/embed/HRXzo2Qm8eQ?autoplay=1&mute=1&loop=1&playlist=HRXzo2Qm8eQ&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&iv_load_policy=3&disablekb=1&fs=0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            style={{ width: "100%", height: "100%", border: "none", display: "block" }}
            title="Aurora background video"
            tabIndex={-1}
          />
          {/* Transparent blocker */}
          <div style={{ position: "absolute", inset: 0, zIndex: 1 }} />
        </div>

        {/* Dark overlay */}
        <div className="absolute inset-0" style={{ background: "rgba(6,10,6,0.58)", pointerEvents: "none" }} />

        {/* Grid overlay */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.018) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.018) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            pointerEvents: "none",
          }}
        />

        {/* Cinematic reveal */}
        <div className="hero-video-reveal absolute inset-0 bg-dark" />
      </div>

      {/* ── Content ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-36 pb-24 w-full">

        {/* Top horizontal rule */}
        <div className="hero-anim-1 flex items-center gap-4 mb-10">
          <div className="h-px flex-1 bg-white/10" />
          <p className="section-label">Business Consulting</p>
          <div className="h-px w-12 bg-accent/40" />
        </div>

        <div className="grid lg:grid-cols-2 gap-0 items-center">

          {/* Left */}
          <div className="lg:pr-16 lg:border-r lg:border-white/[0.08]">
            <h1
              className="hero-anim-2 font-extrabold text-white leading-[1.04] tracking-tight mb-7"
              style={{ fontSize: "clamp(2.6rem, 6vw, 4.5rem)" }}
            >
              Elevate Your Business{" "}
              <span className="text-accent">to New Heights</span>
            </h1>
            <p className="hero-anim-3 text-white/55 text-lg leading-relaxed max-w-md mb-10">
              Derevuelo empowers organizations with strategic clarity, operational
              excellence, and sustainable growth through expert consulting.
            </p>

            {/* Inline stat strip */}
            <div className="hero-anim-4 flex items-center gap-0 border border-white/[0.08]">
              {[
                { val: "12+", lbl: "Years" },
                { val: "150+", lbl: "Projects" },
                { val: "98%", lbl: "Satisfaction" },
              ].map((s, i) => (
                <div
                  key={i}
                  className="flex-1 text-center py-4 border-r border-white/[0.08] last:border-0"
                >
                  <div className="text-accent font-extrabold text-xl">{s.val}</div>
                  <div className="text-white/35 text-xs tracking-widest uppercase mt-0.5">{s.lbl}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right */}
          <div className="hero-anim-5 flex flex-col items-start lg:items-end gap-8 lg:pl-16 mt-12 lg:mt-0">
            {/* Feature list */}
            <div className="w-full max-w-sm">
              <p className="text-white/30 text-xs font-semibold tracking-widest uppercase mb-4">
                What we deliver
              </p>
              {[
                "Strategic Advisory & Planning",
                "Business Transformation",
                "Market Growth Solutions",
                "Performance Optimization",
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 py-3 border-b border-white/[0.06] last:border-0"
                >
                  <span className="text-accent font-bold text-xs">+</span>
                  <span className="text-white/65 text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>

            {/* CTA Card — sharp */}
            <a
              href="#contact"
              className="group block bg-accent p-8 w-full max-w-sm relative overflow-hidden"
              style={{ transition: "background 0.3s, box-shadow 0.3s" }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.background = "#fff";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 24px 56px rgba(61,255,110,0.22)";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.background = "#3dff6e";
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
              }}
            >
              {/* Decorative corner lines */}
              <CornerBrackets color="rgba(10,10,10,0.2)" size={12} />
              <p className="text-dark font-bold text-xl mb-1">Shall we begin?</p>
              <p className="text-dark/50 text-sm mb-6">Schedule a free consultation today</p>
              <div className="flex items-center justify-between">
                <span className="text-dark font-bold text-sm tracking-widest uppercase text-xs">Book Now</span>
                <span className="text-dark text-2xl transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 inline-block font-light">↗</span>
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-dark to-transparent pointer-events-none z-10" />
    </section>
  );
}

/* ─────────────────────────────
   Partners / Ticker
───────────────────────────── */
function Partners() {
  const partners = [
    "Meridian Group",
    "Atlas Ventures",
    "Pinnacle Corp",
    "Nexus Holdings",
    "Vanguard Co.",
    "Catalyst Partners",
    "Summit Global",
    "Horizon Capital",
  ];

  return (
    <section className="bg-light overflow-hidden border-t border-b border-dark/[0.07]">
      <div className="flex items-stretch">
        {/* Left label */}
        <div className="hidden md:flex items-center px-8 border-r border-dark/[0.07] shrink-0">
          <p className="text-dark/30 text-xs font-bold tracking-widest uppercase whitespace-nowrap">
            Trusted by
          </p>
        </div>
        {/* Ticker */}
        <div className="overflow-hidden flex-1 py-5">
          <div className="ticker-inner">
            {[...partners, ...partners].map((partner, i) => (
              <div key={i} className="partner-item">
                <span className="text-accent mr-3 opacity-40">—</span>
                {partner}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────
   Services Section
───────────────────────────── */
function Services() {
  const services = [
    {
      num: "01",
      icon: (
        <svg width="24" height="24" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="3" y="3" width="9" height="9"/>
          <rect x="16" y="3" width="9" height="9"/>
          <rect x="3" y="16" width="9" height="9"/>
          <rect x="16" y="16" width="9" height="9"/>
        </svg>
      ),
      title: "Strategic Advisory",
      desc: "We analyze your business landscape and craft data-driven strategies that align with your goals and accelerate growth.",
      bullets: ["Market intelligence & analysis", "Competitive positioning", "Long-term roadmapping"],
    },
    {
      num: "02",
      icon: (
        <svg width="24" height="24" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="14" cy="14" r="10"/>
          <path d="M14 8v6l4 2"/>
        </svg>
      ),
      title: "Business Transformation",
      desc: "We guide organizations through change, modernizing operations, processes, and culture for lasting competitive impact.",
      bullets: ["Operational re-engineering", "Digital process adoption", "Culture & change management"],
    },
    {
      num: "03",
      icon: (
        <svg width="24" height="24" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5">
          <polyline points="4 20 10 12 16 16 24 6"/>
          <path d="M20 6h4v4"/>
        </svg>
      ),
      title: "Growth Solutions",
      desc: "We identify and unlock new revenue streams and market opportunities to fuel sustainable, scalable growth.",
      bullets: ["Revenue stream expansion", "Market entry strategy", "Partnership development"],
    },
  ];

  return (
    <section id="solutions" className="bg-light py-28 relative overflow-hidden">
      {/* Decorative vertical line */}
      <div className="absolute top-0 bottom-0 left-1/2 w-px bg-dark/[0.04] pointer-events-none hidden lg:block" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 pb-16 border-b border-dark/[0.08]">
          <div className="flex items-start gap-6">
            {/* Vertical accent */}
            <div className="w-px bg-accent self-stretch min-h-[80px] shrink-0" />
            <div>
              <p className="section-label mb-4 reveal">WHAT WE DO</p>
              <div className="grid md:grid-cols-2 gap-8 items-end">
                <h2
                  className="font-extrabold text-dark leading-tight reveal reveal-delay-1"
                  style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)" }}
                >
                  Expert solutions to take your business further
                </h2>
                <p className="text-dark/50 text-base leading-relaxed reveal reveal-delay-2">
                  Our consulting practice combines deep industry knowledge with innovative
                  thinking to deliver results that matter.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Services grid */}
        <div className="grid md:grid-cols-3 divide-x divide-dark/[0.07] mb-14 border border-dark/[0.07]">
          {services.map((service, i) => (
            <div
              key={i}
              className={`service-card reveal reveal-delay-${i + 2} p-8 cursor-pointer group relative`}
            >
              <CornerBrackets color="rgba(61,255,110,0)" size={10} />
              {/* Number */}
              <div className="flex items-center justify-between mb-8">
                <span className="text-dark/15 font-extrabold text-4xl leading-none select-none">
                  {service.num}
                </span>
                <div className="text-dark/40 group-hover:text-dark transition-colors duration-300">
                  {service.icon}
                </div>
              </div>

              <h3 className="font-bold text-dark text-lg mb-3">{service.title}</h3>
              <p className="text-dark/50 text-sm leading-relaxed mb-6">{service.desc}</p>

              {/* Divider */}
              <div className="w-8 h-px bg-accent mb-6" />

              <ul className="space-y-2 mb-8">
                {service.bullets.map((b, j) => (
                  <li key={j} className="flex items-center gap-2 text-dark/55 text-sm">
                    <span className="w-1 h-1 bg-accent inline-block shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
              <div className="flex items-center gap-3 text-dark text-xs font-bold tracking-widest uppercase">
                <span>Read more</span>
                <span className="arrow-icon">↗</span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-end reveal">
          <a
            href="#contact"
            className="inline-flex items-center gap-3 bg-dark text-white font-bold px-8 py-4 hover:bg-accent hover:text-dark transition-all duration-300 group"
          >
            View Full Offer
            <span className="w-8 h-8 border border-white/20 group-hover:border-dark flex items-center justify-center transition-all duration-300 text-sm group-hover:rotate-45">
              ↗
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────
   Vision / About Section
───────────────────────────── */
function Vision() {
  const stats = [
    { value: "12+", label: "Years of Experience" },
    { value: "150+", label: "Successful Projects" },
    { value: "98%", label: "Client Satisfaction" },
    { value: "40+", label: "Global Clients" },
  ];

  return (
    <section id="about" className="bg-dark relative overflow-hidden py-0 noise">
      {/* Decorative lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-white/[0.06]" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-white/[0.06]" />
      <div
        className="aurora-blob-1 absolute pointer-events-none opacity-[0.1]"
        style={{
          width: "600px",
          height: "600px",
          background: "radial-gradient(circle, #3dff6e, transparent)",
          top: "-20%",
          left: "-15%",
          borderRadius: 0,
        }}
      />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 min-h-[640px] divide-x divide-white/[0.06]">

        {/* Left — geometric D */}
        <div className="relative flex items-center justify-center py-24 lg:py-0">
          {/* Background crosshair lines */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-px h-full bg-white/[0.04]" />
          </div>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-full h-px bg-white/[0.04]" />
          </div>

          <div className="float-anim relative z-10">
            {/* Main sharp square */}
            <div
              className="w-64 h-64 border border-white/10 flex items-center justify-center relative"
              style={{ background: "rgba(255,255,255,0.02)" }}
            >
              <CornerBrackets color="rgba(61,255,110,0.3)" size={16} />
              <div className="text-center">
                <div className="text-accent font-extrabold leading-none" style={{ fontSize: "6rem" }}>D</div>
                <div className="text-white/25 text-xs font-medium mt-1 tracking-[0.3em]">DEREVUELO</div>
              </div>
            </div>

            {/* Floating accent squares */}
            <div className="absolute -top-3 -right-3 w-6 h-6 bg-accent opacity-70" />
            <div className="absolute -bottom-5 -left-5 w-10 h-10 border border-accent/25" />
            <div className="absolute top-1/2 -left-10 w-2 h-2 bg-white/15" />
          </div>
        </div>

        {/* Right */}
        <div className="py-24 flex flex-col justify-center lg:pl-16">
          <div className="flex items-center gap-4 mb-6 reveal">
            <div className="h-px w-8 bg-accent" />
            <p className="section-label">OUR VISION</p>
          </div>
          <h2
            className="font-extrabold text-white leading-tight mb-8 reveal reveal-delay-1"
            style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)" }}
          >
            Empowering businesses to thrive in an ever-evolving world
          </h2>
          <p className="text-white/45 text-base leading-relaxed mb-12 reveal reveal-delay-2">
            At Derevuelo, we believe every organization holds untapped potential. Our mission
            is to unlock that potential through expert guidance, innovative strategies, and
            deep partnership — turning ambition into measurable results.
          </p>

          {/* Stats — sharp grid */}
          <div className="grid grid-cols-2 border border-white/[0.08]">
            {stats.map((stat, i) => (
              <div
                key={i}
                className={`reveal reveal-delay-${i + 3} p-6 relative
                  ${i % 2 === 0 ? "border-r border-white/[0.08]" : ""}
                  ${i < 2 ? "border-b border-white/[0.08]" : ""}
                  hover:bg-white/[0.02] transition-colors duration-300`}
              >
                <CornerBrackets color="rgba(61,255,110,0.15)" size={8} />
                <div className="stat-number text-accent">{stat.value}</div>
                <div className="text-white/35 text-xs mt-2 font-medium tracking-wider uppercase">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────
   Cases / Portfolio
───────────────────────────── */
function Cases() {
  const cases = [
    {
      num: "01",
      tag: "Strategic Advisory",
      title: "Restructuring a $500M logistics group for global scale",
      result: "+38% operational efficiency",
    },
    {
      num: "02",
      tag: "Business Transformation",
      title: "Digitizing a legacy retailer across 12 countries",
      result: "$120M in new digital revenue",
    },
    {
      num: "03",
      tag: "Growth Solutions",
      title: "Launching a fintech brand into three emerging markets",
      result: "2.4× user growth in 18 months",
    },
  ];

  return (
    <section id="cases" className="bg-dark py-28 relative overflow-hidden">
      {/* Horizontal rule decorations */}
      <div className="absolute top-0 left-0 right-0 h-px bg-white/[0.06]" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-8 items-end mb-16 pb-16 border-b border-white/[0.06]">
          <div>
            <div className="flex items-center gap-4 mb-4 reveal">
              <div className="h-px w-8 bg-accent" />
              <p className="section-label">WHAT PROJECTS DO WE IMPLEMENT</p>
            </div>
            <h2
              className="font-extrabold text-white leading-tight reveal reveal-delay-1"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
            >
              Explore the solutions we co-create
            </h2>
          </div>
          <div className="flex md:justify-end reveal reveal-delay-2">
            <a href="#contact" className="btn-outline text-xs">
              View All Cases →
            </a>
          </div>
        </div>

        {/* Cases — horizontal list with dividers */}
        <div className="divide-y divide-white/[0.06]">
          {cases.map((c, i) => (
            <div
              key={i}
              className={`reveal reveal-delay-${i + 2} group flex items-start gap-8 py-10 cursor-pointer hover:bg-white/[0.015] transition-colors duration-300 px-4 -mx-4`}
            >
              {/* Number */}
              <span className="text-white/10 font-extrabold text-5xl leading-none select-none shrink-0 group-hover:text-accent/20 transition-colors duration-300">
                {c.num}
              </span>
              {/* Content */}
              <div className="flex-1 min-w-0">
                <span className="inline-block text-accent text-xs font-bold tracking-widest uppercase mb-4 border border-accent/25 px-3 py-1">
                  {c.tag}
                </span>
                <h3 className="font-bold text-white text-xl leading-snug">
                  {c.title}
                </h3>
              </div>
              {/* Result */}
              <div className="shrink-0 text-right hidden md:block">
                <div className="text-accent text-sm font-bold mb-1">{c.result}</div>
                <div className="text-white/20 text-xs">View Case →</div>
              </div>
              {/* Arrow */}
              <span className="text-white/20 group-hover:text-accent transition-colors duration-200 text-xl shrink-0 self-center">→</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────
   CTA Section
───────────────────────────── */
function CTA() {
  return (
    <section id="contact" className="bg-light py-28 relative overflow-hidden">
      {/* Decorative lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-dark/[0.07]" />
      <div className="absolute left-8 top-0 bottom-0 w-px bg-dark/[0.04] hidden xl:block" />
      <div className="absolute right-8 top-0 bottom-0 w-px bg-dark/[0.04] hidden xl:block" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">

        {/* Top accent */}
        <div className="flex items-center justify-center gap-4 mb-10 reveal">
          <div className="h-px w-12 bg-dark/20" />
          <p className="section-label !text-dark/40">LET&apos;S WORK TOGETHER</p>
          <div className="h-px w-12 bg-dark/20" />
        </div>

        <h2
          className="font-extrabold text-dark leading-tight mb-8 reveal reveal-delay-1"
          style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
        >
          Ready to transform <br />
          <span className="text-accent">
            your business?
          </span>
        </h2>

        <p className="text-dark/45 text-lg leading-relaxed max-w-xl mx-auto mb-12 reveal reveal-delay-2">
          Let&apos;s start a conversation. Our consultants are ready to understand
          your challenges and design a path forward.
        </p>

        {/* CTA block — sharp bordered */}
        <div className="reveal reveal-delay-3 border border-dark/[0.1] p-10 relative max-w-lg mx-auto mb-12">
          <CornerBrackets color="rgba(61,255,110,0.6)" size={16} />
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="mailto:hello@derevuelo.com" className="btn-green text-sm">
              Book a Free Consultation
              <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                <path d="M1 13L13 1M13 1H4M13 1V10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a href="tel:+18000000000" className="btn-outline-dark text-sm width-auto">
              Call Us Now
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-8 reveal reveal-delay-4">
          {["No commitment required", "Response within 24h", "Confidential & secure"].map((item, i) => (
            <div key={i} className="flex items-center gap-2 text-dark/35 text-sm">
              <span className="text-accent font-bold text-xs">✓</span>
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────
   Main Page
───────────────────────────── */
export default function Home() {
  useScrollReveal();

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Partners />
        <Services />
        <Vision />
        <Cases />
        <CTA />
      </main>
      <Footer />
    </>
  );
}