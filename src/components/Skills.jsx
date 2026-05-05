import { motion } from "framer-motion";
import { CODE_SNIPPET, SKILLS } from "../data/portfolioData";
import { fade } from "../utils/fade";

export default function Skills() {
  return (
    <section id="skills" className="section" style={{ background: "var(--surface)" }}>
      <div className="wrap">
        <motion.div {...fade()}>
          <div className="sh">
            <span className="mono-label">02 · Skills</span>
            <div className="sh-line" />
          </div>
          <h2 style={{ fontFamily: "var(--fd)", fontSize: "clamp(28px,4vw,44px)", fontWeight: 300, letterSpacing: "-.02em", marginBottom: 48 }}>
            The <em style={{ color: "var(--gold)", fontStyle: "italic" }}>toolkit</em> behind the craft
          </h2>
        </motion.div>

        <div className="skills-grid">
          {SKILLS.map(({ cat, icon, items }, categoryIndex) => (
            <motion.div key={cat} className="skill-card" {...fade(categoryIndex * 0.08)}>
              <div className="skill-cat"><span>{icon}</span> {cat}</div>
              {items.map(({ name, pct }, itemIndex) => (
                <div key={name} className="skill-row">
                  <div className="skill-row-top"><span>{name}</span><span className="skill-pct">{pct}%</span></div>
                  <div className="skill-bar">
                    <motion.div className="skill-fill" style={{ width: `${pct}%` }}
                      initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }}
                      transition={{ delay: categoryIndex * 0.08 + itemIndex * 0.05 + 0.2, duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
                    />
                  </div>
                </div>
              ))}
            </motion.div>
          ))}
        </div>

        <motion.div {...fade(0.3)} style={{ marginTop: 56 }}>
          <div style={{ fontFamily: "var(--fm)", fontSize: 11, letterSpacing: ".12em", textTransform: "uppercase", color: "var(--text-3)", marginBottom: 20 }}>
            Clean Code Showcase — Task Manager REST Controller
          </div>
          <div className="code-panel">
            <div className="code-header">
              <div className="code-dots">
                <span className="code-dot-r" />
                <span className="code-dot-y" />
                <span className="code-dot-g" />
              </div>
              <span className="code-title">TaskController.java · Spring Boot REST API</span>
            </div>
            <div className="code-body">
              <pre dangerouslySetInnerHTML={{ __html: CODE_SNIPPET }} />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
