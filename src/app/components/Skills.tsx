import { motion } from "motion/react";

const categories = [
  {
    label: "Business",
    color: "#3b82f6",
    skills: [
      { name: "Business Development", pct: 88 },
      { name: "Account Management", pct: 82 },
      { name: "Customer Relationship Management", pct: 85 },
      { name: "Trade Marketing", pct: 75 },
    ],
  },
  {
    label: "Analytical",
    color: "#8b5cf6",
    skills: [
      { name: "Market Research", pct: 80 },
      { name: "Competitor Analysis", pct: 78 },
      { name: "Business Analysis", pct: 76 },
    ],
  },
  {
    label: "Tools",
    color: "#10b981",
    skills: [
      { name: "Microsoft Office", pct: 90 },
      { name: "PowerPoint", pct: 92 },
      { name: "Excel", pct: 80 },
    ],
  },
  {
    label: "Language",
    color: "#f59e0b",
    skills: [
      { name: "Vietnamese (Native)", pct: 100 },
      { name: "English – IELTS 6.0", pct: 72 },
    ],
  },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

export function Skills() {
  return (
    <section
      id="skills"
      style={{
        padding: "clamp(5rem, 10vw, 9rem) 1.5rem",
        background: "rgba(255,255,255,0.015)",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <motion.p {...fadeUp(0)} style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 500, fontSize: "0.78rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#3b82f6", marginBottom: "1rem" }}>
          Skills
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
            margin: "0 0 3rem",
          }}
        >
          Capabilities & Expertise
        </motion.h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.25rem" }}>
          {categories.map((cat, ci) => (
            <motion.div
              key={cat.label}
              {...fadeUp(0.1 + ci * 0.1)}
              style={{
                background: "#111111",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "14px",
                padding: "1.75rem",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "1.5rem" }}>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: cat.color, display: "block" }} />
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "0.85rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "#eaeaea", margin: 0 }}>{cat.label}</p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
                {cat.skills.map((s, si) => (
                  <div key={s.name}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.4rem" }}>
                      <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 400, fontSize: "0.85rem", color: "#888888" }}>{s.name}</span>
                      <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 500, fontSize: "0.8rem", color: cat.color }}>{s.pct}%</span>
                    </div>
                    <div style={{ height: "3px", background: "rgba(255,255,255,0.07)", borderRadius: "3px", overflow: "hidden" }}>
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${s.pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 + si * 0.08, ease: "easeOut" }}
                        style={{ height: "100%", background: `linear-gradient(90deg, ${cat.color}, ${cat.color}aa)`, borderRadius: "3px" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
