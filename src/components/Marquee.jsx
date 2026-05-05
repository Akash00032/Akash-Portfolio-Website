import { MARQUEE_ITEMS } from "../data/portfolioData";

export default function Marquee() {
  return (
    <div className="mqstrip">
      <div className="mq-track">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, index) => (
          <span key={`${item}-${index}`} style={{ fontFamily: "var(--fm)", fontSize: 11, letterSpacing: ".12em", textTransform: "uppercase", color: "var(--text-2)", whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ color: "var(--gold)", fontSize: 7 }}>◆</span> {item}
          </span>
        ))}
      </div>
    </div>
  );
}
