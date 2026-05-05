import { motion } from "framer-motion";
import { useState } from "react";
import { ME } from "../data/portfolioData";
import { fade } from "../utils/fade";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setStatus("sending");

    try {
      const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: "service_d4zzsit",
          template_id: "template_j3h1bev",
          user_id: "0dv2uh68cft2_8JGd",
          template_params: {
            from_name: form.name,
            from_email: form.email,
            subject: form.subject || "Portfolio Contact",
            message: form.message,
            to_email: ME.email,
          },
        }),
      });

      if (!response.ok) throw new Error("Email send failed");

      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setStatus(null), 5000);
    } catch {
      window.location.href = `mailto:${ME.email}?subject=${encodeURIComponent(form.subject || "Hello Akash")}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`;
      setStatus("success");
      setTimeout(() => setStatus(null), 4000);
    }
  };

  return (
    <section id="contact" className="section" style={{ background: "var(--surface)" }}>
      <div className="wrap">
        <motion.div {...fade()}>
          <div className="sh">
            <span className="mono-label">05 · Contact</span>
            <div className="sh-line" />
          </div>
        </motion.div>

        <div className="contact-grid">
          <motion.div {...fade(0.1)}>
            <h2 style={{ fontFamily: "var(--fd)", fontSize: "clamp(36px,5.5vw,72px)", fontWeight: 300, lineHeight: 0.92, letterSpacing: "-.02em", marginBottom: 24 }}>
              Let's build<br />
              <em className="tg" style={{ fontStyle: "italic" }}>something</em><br />
              remarkable.
            </h2>
            <p style={{ color: "var(--text-2)", fontSize: 15, lineHeight: 1.8, marginBottom: 36, maxWidth: 420 }}>
              Open to backend / full-stack roles, internships, and freelance projects. Let's connect!
            </p>
            {[
              { icon: "✉️", label: "Email", value: ME.email, href: `mailto:${ME.email}` },
              { icon: "📞", label: "Phone", value: ME.phone, href: `tel:${ME.phone}` },
              { icon: "⭐", label: "GitHub", value: "@Akash00032", href: ME.github },
              { icon: "💼", label: "LinkedIn", value: "aakash-kumar-479a781b7", href: ME.linkedin },
              { icon: "📸", label: "Instagram", value: "@x_akash_chauhan", href: ME.instagram },
              { icon: "📍", label: "Location", value: ME.location, href: null },
            ].map(({ icon, label, value, href }) => (
              <div key={label} className="contact-row">
                <div className="ci">{icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: "var(--fm)", fontSize: 10, letterSpacing: ".12em", textTransform: "uppercase", color: "var(--text-3)", marginBottom: 3 }}>{label}</div>
                  {href ? (
                    <a href={href} target="_blank" rel="noreferrer" style={{ fontSize: 13, color: "var(--text)", transition: "color .3s" }} onMouseEnter={(e) => e.currentTarget.style.color = "var(--gold)"} onMouseLeave={(e) => e.currentTarget.style.color = "var(--text)"}>
                      {value}
                    </a>
                  ) : (
                    <span style={{ fontSize: 13 }}>{value}</span>
                  )}
                </div>
                {href && <span style={{ color: "var(--text-3)", fontSize: 14 }}>↗</span>}
              </div>
            ))}
          </motion.div>

          <motion.div {...fade(0.2)}>
            <div style={{ background: "var(--bg)", border: "1px solid var(--border)", padding: "32px 28px" }}>
              <div style={{ fontFamily: "var(--fm)", fontSize: 11, letterSpacing: ".12em", textTransform: "uppercase", color: "var(--gold)", marginBottom: 24 }}>
                Send a Message
              </div>

              <form onSubmit={handleSubmit}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 0 }}>
                  <div className="form-group">
                    <label className="form-label">Name *</label>
                    <input className="form-input" name="name" value={form.name} onChange={handleChange} placeholder="Your name" required />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Email *</label>
                    <input className="form-input" type="email" name="email" value={form.email} onChange={handleChange} placeholder="your@email.com" required />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Subject</label>
                  <input className="form-input" name="subject" value={form.subject} onChange={handleChange} placeholder="Job opportunity / Collaboration / Hello" />
                </div>

                <div className="form-group">
                  <label className="form-label">Message *</label>
                  <textarea className="form-textarea" name="message" value={form.message} onChange={handleChange} rows={5} placeholder="Tell me about the opportunity or project..." required />
                </div>

                <button type="submit" className="btn-gold" style={{ width: "100%", justifyContent: "center" }} disabled={status === "sending"}>
                  {status === "sending" ? "⏳ Sending..." : "✉️ Send Message"}
                </button>

                {status === "success" && <div className="form-status success">✅ Message sent! I'll get back to you soon.</div>}
                {status === "error" && <div className="form-status error">❌ Something went wrong. Please email me directly.</div>}
              </form>

              <p style={{ fontFamily: "var(--fm)", fontSize: 10, letterSpacing: ".07em", color: "var(--text-3)", marginTop: 16, textAlign: "center" }}>
                💡 To enable form sending: add your EmailJS credentials in App.jsx contact section
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
