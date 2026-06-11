import { motion } from "motion/react";
import { Users, TrendingUp, Palette } from "lucide-react";

const roles = [
  {
    org: "BELL English Club",
    role: "Finance Coordinator",
    icon: TrendingUp,
    color: "#3b82f6",
    highlights: ["Event budgeting & financial planning", "Logistics coordination", "100+ attendees per event"],
    metric: "100+",
    metricLabel: "Attendees",
  },
  {
    org: "BELL English Club",
    role: "Team Leader",
    icon: Users,
    color: "#8b5cf6",
    highlights: ["Led a team of 6 members", "Communication campaign strategy", "End-to-end event execution"],
    metric: "6",
    metricLabel: "Team Size",
  },
  {
    org: "BELL English Club",
    role: "Design Coordinator",
    icon: Palette,
    color: "#10b981",
    highlights: ["Creative concept development", "Content creation & visual design", "350+ Facebook interactions"],
    metric: "350+",
    metricLabel: "Interactions",
  },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

export function Leadership() {
  return (
    <section
      id="leadership"
      style={{
        padding: "clamp(5rem, 10vw, 9rem) 1.5rem",
        background: "rgba(255,255,255,0.015)",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <motion.p {...fadeUp(0)} style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 500, fontSize: "0.78rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#3b82f6", marginBottom: "1rem" }}>
          Leadership
        </motion.p>
        <motion.h2
          {...fadeUp(0.1)}
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 800,
            fontSize: "clamp(2rem, 5vw, 3rem)",
            lineHeight: 1.1,
            letterSpacing: "-0.025em",
            color: "#ffffff",
            margin: "0 0 0.75rem",
          }}
        >
          Leadership & Extracurricular
        </motion.h2>
        <motion.p {...fadeUp(0.15)} style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 400, fontSize: "1rem", color: "#666666", margin: "0 0 3rem" }}>
          BELL English Club — Student Organization, UEH
        </motion.p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.25rem" }}>
          {roles.map((r, i) => {
            const Icon = r.icon;
            return (
              <motion.div
                key={i}
                {...fadeUp(0.1 + i * 0.1)}
                style={{
                  background: "#111111",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: "14px",
                  padding: "1.75rem",
                  transition: "border-color 0.2s, transform 0.2s",
                }}
                whileHover={{ y: -4, borderColor: `${r.color}33` } as any}
              >
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "1.25rem" }}>
                  <div>
                    <div style={{ width: "40px", height: "40px", background: `${r.color}1a`, borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "0.85rem" }}>
                      <Icon size={18} color={r.color} />
                    </div>
                    <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "1rem", color: "#ffffff", margin: "0 0 0.2rem" }}>{r.role}</p>
                    <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 400, fontSize: "0.8rem", color: "#555555", margin: 0 }}>{r.org}</p>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "2rem", color: r.color, lineHeight: 1, margin: "0 0 0.2rem" }}>{r.metric}</p>
                    <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 400, fontSize: "0.72rem", color: "#555", letterSpacing: "0.08em", textTransform: "uppercase", margin: 0 }}>{r.metricLabel}</p>
                  </div>
                </div>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                  {r.highlights.map((h, j) => (
                    <li key={j} style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                      <span style={{ width: "5px", height: "5px", minWidth: "5px", borderRadius: "50%", background: r.color, display: "block", opacity: 0.7 }} />
                      <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 400, fontSize: "0.85rem", color: "#777777", lineHeight: 1.5 }}>{h}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
