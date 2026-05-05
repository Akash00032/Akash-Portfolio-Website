import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { AI_KB } from "../data/portfolioData";
import { fade } from "../utils/fade";

export default function AIAssistant() {
  const [messages, setMessages] = useState([{ role: "ai", text: AI_KB.default }]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const botRef = useRef(null);

  const getReply = (query) => {
    const normalized = query.toLowerCase();
    if (normalized.match(/skill|tech|stack|language|know/)) return AI_KB.skills;
    if (normalized.match(/project|work|built|app|system|chatbot|ecommerce|kafka/)) return AI_KB.projects;
    if (normalized.match(/intern|experience|job|edulyt/)) return AI_KB.experience;
    if (normalized.match(/edu|degree|college|university|mca|bca|amity/)) return AI_KB.education;
    if (normalized.match(/cert|certification|jpmorgan|walmart|udemy|forage/)) return AI_KB.certifications;
    if (normalized.match(/achiev|impact|accuracy|result|stat/)) return AI_KB.achievements;
    if (normalized.match(/contact|email|reach|hire|phone|call/)) return AI_KB.contact;
    return "Great question! Akash is a Java Full Stack Developer specialising in Spring Boot and React. Ask about his **skills**, **projects**, **experience**, **education**, **certifications**, or **contact** info!";
  };

  const sendMessage = useCallback(() => {
    if (!input.trim()) return;
    const question = input.trim();
    setMessages((current) => [...current, { role: "user", text: question }]);
    setInput("");
    setTyping(true);

    setTimeout(() => {
      setMessages((current) => [...current, { role: "ai", text: getReply(question) }]);
      setTyping(false);
    }, 900);
  }, [input]);

  useEffect(() => {
    botRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const formatRichText = (text) => ({ __html: text.replace(/\*\*(.*?)\*\*/g, `<strong style="color:var(--gold)">$1</strong>`) });

  const prompts = [
    "What are his skills?",
    "Tell me about projects",
    "Internship experience?",
    "Certifications?",
    "How to contact?",
  ];

  return (
    <section style={{ padding: "72px 0" }}>
      <div className="wrap">
        <motion.div {...fade()} style={{ textAlign: "center", marginBottom: 40 }}>
          <div className="mono-label" style={{ marginBottom: 12 }}>AI Portfolio Assistant</div>
          <h2 style={{ fontFamily: "var(--fd)", fontSize: "clamp(24px,4vw,40px)", fontWeight: 300, letterSpacing: "-.02em" }}>
            Ask me anything about <em style={{ color: "var(--gold)", fontStyle: "italic" }}>Akash</em>
          </h2>
        </motion.div>

        <motion.div {...fade(0.2)} style={{ maxWidth: 700, margin: "0 auto" }}>
          <div className="chat-wrap">
            <div className="chat-msgs">
              <AnimatePresence>
                {messages.map((message, index) => (
                  <motion.div key={`${message.role}-${index}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ display: "flex", justifyContent: message.role === "user" ? "flex-end" : "flex-start" }}>
                    <div className={message.role === "user" ? "msg-user" : "msg-ai"} dangerouslySetInnerHTML={formatRichText(message.text)} />
                  </motion.div>
                ))}
                {typing && (
                  <motion.div key="typing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: "flex", gap: 4, padding: "10px 14px", background: "var(--surface-2)", border: "1px solid var(--border)", borderRadius: "16px 16px 16px 4px", width: "fit-content" }}>
                    {[0, 1, 2].map((dot) => (
                      <motion.span key={dot} animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: dot * 0.15 }} style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--gold)", display: "block" }} />
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
              <div ref={botRef} />
            </div>

            <div style={{ padding: "8px 16px 10px", display: "flex", gap: 7, flexWrap: "wrap" }}>
              {prompts.map((prompt) => (
                <button key={prompt} className="chat-pill" onClick={() => setInput(prompt)}>{prompt}</button>
              ))}
            </div>

            <div className="chat-input-row">
              <input className="chat-input" value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={(event) => event.key === "Enter" && sendMessage()} placeholder="Ask about skills, projects, experience..." />
              <button className="chat-send" onClick={sendMessage}>Send ↑</button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
