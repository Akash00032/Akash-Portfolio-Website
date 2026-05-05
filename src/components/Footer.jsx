import { ME } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer className="footer">
      <span style={{ fontFamily: "var(--fd)", fontSize: 20, fontWeight: 600, color: "var(--gold)" }}>
        AK<span style={{ color: "var(--text-3)" }}>.</span>
      </span>
      <span>
        © {new Date().getFullYear()} Akash Kumar · Java Full Stack Developer · MCA Amity University, Noida
      </span>
      <div style={{ display: "flex", gap: 20 }}>
        {[
          ["GitHub", ME.github],
          ["LinkedIn", ME.linkedin],
          ["Instagram", ME.instagram],
        ].map(([label, href]) => (
          <a key={label} href={href} target="_blank" rel="noreferrer" style={{ color: "var(--text-3)", transition: "color .3s" }} onMouseEnter={(e) => e.currentTarget.style.color = "var(--gold)"} onMouseLeave={(e) => e.currentTarget.style.color = "var(--text-3)"}>
            {label}
          </a>
        ))}
      </div>
    </footer>
  );
}
