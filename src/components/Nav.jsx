import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ME } from "../data/portfolioData";

const LINKS = [["Home", "#home"], ["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"], ["Experience", "#experience"], ["Contact", "#contact"]];

export default function Nav({ theme, toggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <nav className="nav">
        <div className="nav-inner">
          <a href="#home" className="nav-logo">AK<span style={{ color: "var(--text-3)" }}>.</span></a>
          <ul className="nav-links-list">
            {LINKS.map(([label, href]) => (
              <li key={label}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
          <div className="nav-right">
            <button className="theme-btn" onClick={toggleTheme}> {theme === "dark" ? "☀️" : "🌙"} </button>
            <a href={ME.resume} target="_blank" rel="noreferrer" className="resume-btn">Résumé ↓</a>
            <button className="ham-btn" onClick={() => setMobileOpen(true)}>☰</button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div className="mob-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMobileOpen(false)} />
            <motion.div className="mob-nav" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ ease: [0.23, 1, 0.32, 1], duration: 0.4 }}>
              <button
                style={{ position: "absolute", top: 20, right: 20, background: "none", border: "none", color: "var(--text-2)", fontSize: 22, cursor: "pointer" }}
                onClick={() => setMobileOpen(false)}
              >
                ✕
              </button>
              {LINKS.map(([label, href]) => (
                <a key={label} href={href} onClick={() => setMobileOpen(false)}>{label}</a>
              ))}
              <a href={ME.resume} target="_blank" rel="noreferrer" className="btn-gold" style={{ marginTop: 16 }}>↓ Download CV</a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
