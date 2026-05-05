import { motion, useScroll, useTransform } from "framer-motion";
import { CURRENTLY_BUILDING, ME, ROLES } from "../data/portfolioData";
import useTypewriter from "../hooks/useTypewriter";
import { fade } from "../utils/fade";
import ParticleCanvas from "./ParticleCanvas";

export default function Hero() {
  const role = useTypewriter(ROLES);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, -90]);
  const opacity = useTransform(scrollY, [0, 380], [1, 0]);

  return (
    <section id="home" className="hero">
      <ParticleCanvas />
      <div className="orb" style={{ width: 500, height: 500, background: "radial-gradient(circle,rgba(201,162,39,.1) 0%,transparent 70%)", top: "8%", right: "-6%", zIndex: 0 }} />
      <motion.div style={{ y, opacity, position: "relative", zIndex: 1 }} className="wrap">
        <div className="hero-grid">
          <div>
            <motion.div {...fade(0.1)} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 24 }}>
              <span className="status-dot" style={{ position: "relative" }} />
              <span style={{ fontFamily: "var(--fm)", fontSize: 11, letterSpacing: ".12em", textTransform: "uppercase", color: "var(--text-2)" }}>
                Available for opportunities · India
              </span>
            </motion.div>

            <motion.h1 className="hero-name" {...fade(0.2)}>
              Akash<br /><em>Kumar</em>
            </motion.h1>

            <motion.div {...fade(0.32)} style={{ margin: "20px 0 14px" }}>
              <div className="tw-wrap">
                <span style={{ color: "var(--text-3)", fontFamily: "var(--fm)" }}>// </span>
                {role}<span className="tw-cur">|</span>
              </div>
            </motion.div>

            <motion.p {...fade(0.4)} style={{ fontSize: "clamp(14px,1.7vw,17px)", color: "var(--text-2)", maxWidth: 520, lineHeight: 1.75, marginBottom: 28 }}>
              Building Scalable Backend Systems &amp; Modern Web Experiences
            </motion.p>

            <motion.div {...fade(0.48)} style={{ marginBottom: 32 }}>
              <div className="building-card">
                <span className="building-pulse" style={{ position: "relative" }} />
                <div>
                  <div style={{ fontFamily: "var(--fm)", fontSize: 10, letterSpacing: ".12em", textTransform: "uppercase", color: "var(--green)", marginBottom: 3 }}>Currently Building</div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text)" }}>{CURRENTLY_BUILDING.title}</div>
                  <div style={{ fontFamily: "var(--fm)", fontSize: 10, color: "var(--text-2)", marginTop: 2 }}>{CURRENTLY_BUILDING.tech}</div>
                </div>
              </div>
            </motion.div>

            <motion.div {...fade(0.54)} style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a href="#projects" className="btn-gold">View Projects →</a>
              <a href="#contact" className="btn-outline">Get in Touch</a>
            </motion.div>

            <motion.div {...fade(0.62)} style={{ display: "flex", gap: 12, marginTop: 32, flexWrap: "wrap" }}>
              {[
                { emoji: "⭐", label: "GitHub", href: ME.github },
                { emoji: "💼", label: "LinkedIn", href: ME.linkedin },
                { emoji: "📸", label: "Instagram", href: ME.instagram },
                { emoji: "✉️", label: "Email", href: `mailto:${ME.email}` },
              ].map((item) => (
                <a key={item.label} href={item.href} target="_blank" rel="noreferrer" className="soc-btn">
                  {item.emoji} {item.label}
                </a>
              ))}
            </motion.div>
          </div>

          <motion.div {...fade(0.25)} style={{ display: "flex", justifyContent: "center" }}>
            <div style={{ position: "relative" }}>
              <div className="profile-ring">
                <div className="profile-glow" />
                <img src="Profile.jpeg" alt="Akash Kumar" className="profile-img" loading="eager" />
              </div>
              <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                style={{ position: "absolute", bottom: 10, right: -10, background: "var(--surface)", border: "1px solid var(--border)", padding: "8px 14px", borderRadius: 8, fontFamily: "var(--fm)", fontSize: 11, color: "var(--gold)", whiteSpace: "nowrap", boxShadow: "0 8px 32px rgba(0,0,0,.3)" }}>
                🎓 Amity University, Noida
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      <div className="scroll-hint">
        <span style={{ fontFamily: "var(--fm)", fontSize: 10, letterSpacing: ".18em", textTransform: "uppercase", color: "var(--text-3)" }}>Scroll</span>
        <motion.span animate={{ y: [0, 7, 0] }} transition={{ repeat: Infinity, duration: 1.8 }} style={{ color: "var(--text-3)" }}>↓</motion.span>
      </div>
    </section>
  );
}
