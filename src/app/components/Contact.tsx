import { motion } from "motion/react";
import { Mail, Phone, MapPin, Linkedin, Send } from "lucide-react";
import { useState } from "react";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

const contactItems = [
  { icon: Mail, label: "Email", value: "nguyenanhlxag6582@gmail.com", href: "mailto:nguyenanhlxag6582@gmail.com" },
  { icon: Phone, label: "Phone", value: "0942 922 616", href: "tel:+84942922616" },
  { icon: MapPin, label: "Location", value: "Ho Chi Minh City, Vietnam", href: null },
  { icon: Linkedin, label: "LinkedIn", value: "Connect on LinkedIn", href: "https://linkedin.com" },
];

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section
      id="contact"
      style={{
        padding: "clamp(5rem, 10vw, 9rem) 1.5rem clamp(4rem, 8vw, 7rem)",
        background: "rgba(255,255,255,0.015)",
        borderTop: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "start" }} className="contact-grid">
          {/* Left */}
          <div>
            <motion.p {...fadeUp(0)} style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 500, fontSize: "0.78rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#3b82f6", marginBottom: "1rem" }}>
              Contact
            </motion.p>
            <motion.h2
              {...fadeUp(0.1)}
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 800,
                fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
                lineHeight: 1.1,
                letterSpacing: "-0.025em",
                color: "#ffffff",
                margin: "0 0 1rem",
              }}
            >
              Let's Build Something Meaningful Together
            </motion.h2>
            <motion.p {...fadeUp(0.2)} style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 400, fontSize: "0.95rem", color: "#666666", lineHeight: 1.75, margin: "0 0 2.5rem", maxWidth: "400px" }}>
              I'm always open to new opportunities, collaborations, or just a conversation about business and technology.
            </motion.p>

            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {contactItems.map((item, i) => {
                const Icon = item.icon;
                const inner = (
                  <motion.div
                    key={i}
                    {...fadeUp(0.25 + i * 0.07)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.875rem",
                      padding: "1rem 1.25rem",
                      background: "#111111",
                      border: "1px solid rgba(255,255,255,0.07)",
                      borderRadius: "10px",
                      transition: "border-color 0.2s, transform 0.2s",
                      cursor: item.href ? "pointer" : "default",
                    }}
                    whileHover={item.href ? { x: 4, borderColor: "rgba(59,130,246,0.3)" } as any : {}}
                  >
                    <div style={{ width: "36px", height: "36px", minWidth: "36px", background: "rgba(59,130,246,0.1)", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Icon size={16} color="#3b82f6" />
                    </div>
                    <div>
                      <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 400, fontSize: "0.72rem", color: "#555", margin: "0 0 0.1rem", letterSpacing: "0.06em", textTransform: "uppercase" }}>{item.label}</p>
                      <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 500, fontSize: "0.9rem", color: "#eaeaea", margin: 0 }}>{item.value}</p>
                    </div>
                  </motion.div>
                );
                return item.href ? (
                  <a key={i} href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" style={{ textDecoration: "none" }}>
                    {inner}
                  </a>
                ) : (
                  <div key={i}>{inner}</div>
                );
              })}
            </div>
          </div>

          {/* Right: form */}
          <motion.div {...fadeUp(0.2)}>
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {[
                { id: "name", label: "Your Name", type: "text", placeholder: "John Smith" },
                { id: "email", label: "Email Address", type: "email", placeholder: "john@company.com" },
              ].map((field) => (
                <div key={field.id}>
                  <label style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 500, fontSize: "0.82rem", color: "#888888", display: "block", marginBottom: "0.5rem", letterSpacing: "0.02em" }}>{field.label}</label>
                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    value={form[field.id as keyof typeof form]}
                    onChange={(e) => setForm({ ...form, [field.id]: e.target.value })}
                    required
                    style={{
                      width: "100%",
                      background: "#111111",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "8px",
                      padding: "0.85rem 1rem",
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontWeight: 400,
                      fontSize: "0.9rem",
                      color: "#ffffff",
                      outline: "none",
                      transition: "border-color 0.2s",
                      boxSizing: "border-box",
                    }}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(59,130,246,0.5)")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)")}
                  />
                </div>
              ))}
              <div>
                <label style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 500, fontSize: "0.82rem", color: "#888888", display: "block", marginBottom: "0.5rem" }}>Message</label>
                <textarea
                  rows={5}
                  placeholder="Tell me about an opportunity or project..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                  style={{
                    width: "100%",
                    background: "#111111",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "8px",
                    padding: "0.85rem 1rem",
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: 400,
                    fontSize: "0.9rem",
                    color: "#ffffff",
                    outline: "none",
                    resize: "vertical",
                    transition: "border-color 0.2s",
                    boxSizing: "border-box",
                  }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(59,130,246,0.5)")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)")}
                />
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0.5rem",
                  background: sent ? "#10b981" : "#3b82f6",
                  border: "none",
                  borderRadius: "8px",
                  padding: "0.9rem 1.5rem",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 600,
                  fontSize: "0.95rem",
                  color: "#ffffff",
                  cursor: "pointer",
                  transition: "background 0.3s",
                  marginTop: "0.25rem",
                }}
              >
                <Send size={16} />
                {sent ? "Message Sent!" : "Send Message"}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 760px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 3rem !important; }
        }
      `}</style>
    </section>
  );
}
