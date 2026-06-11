import { motion } from "motion/react";
import { useState } from "react";
import { ChevronRight } from "lucide-react";

const experiences = [
  {
    role: "Account Management Intern",
    company: "ADA",
    period: "Dec 2025 – Mar 2026",
    type: "Internship",
    color: "#3b82f6",
    achievements: [
      "Coordinated across 3 cross-functional teams to ensure smooth project delivery",
      "Managed operational workflows and tracked business performance metrics",
      "Prepared detailed client reports and performance presentations",
      "Improved internal planning and cross-team communication efficiency",
    ],
  },
  {
    role: "Customer Service Collaborator",
    company: "Talk & Action Language Center",
    period: "Dec 2024 – Jun 2025",
    type: "Part-time",
    color: "#8b5cf6",
    achievements: [
      "Served as first point of contact for students and prospective clients",
      "Managed customer inquiries and resolved service-related issues promptly",
      "Coordinated with teaching and operations teams for seamless service delivery",
      "Developed strong client-facing communication and empathy skills",
    ],
  },
  {
    role: "Trade Marketing Mentee",
    company: "Mega Lifesciences × VAM",
    period: "2024",
    type: "Mentorship",
    color: "#10b981",
    achievements: [
      "Conducted competitor analysis and market surveys across product categories",
      "Built customer relationships through direct field interactions",
      "Delivered trade marketing recommendations based on survey insights",
      "Gained hands-on exposure to FMCG trade marketing strategy",
    ],
  },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

export function Experience() {
  const [active, setActive] = useState(0);
  const exp = experiences[active];

  return (
    <section
      id="experience"
      style={{
        padding: "clamp(5rem, 10vw, 9rem) 1.5rem",
        maxWidth: "1100px",
        margin: "0 auto",
      }}
    >
      <motion.p {...fadeUp(0)} style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 500, fontSize: "0.78rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#3b82f6", marginBottom: "1rem" }}>
        Experience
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
        Where I've Worked
      </motion.h2>

      <motion.div
        {...fadeUp(0.2)}
        style={{
          display: "grid",
          gridTemplateColumns: "280px 1fr",
          gap: "0",
          background: "#111111",
          border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: "16px",
          overflow: "hidden",
          minHeight: "340px",
        }}
        className="experience-grid"
      >
        {/* Sidebar tabs */}
        <div style={{ borderRight: "1px solid rgba(255,255,255,0.06)", padding: "0.5rem" }}>
          {experiences.map((e, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              style={{
                width: "100%",
                textAlign: "left",
                background: active === i ? "rgba(59,130,246,0.08)" : "transparent",
                border: active === i ? "1px solid rgba(59,130,246,0.2)" : "1px solid transparent",
                borderRadius: "8px",
                padding: "1rem 1rem",
                cursor: "pointer",
                marginBottom: "0.25rem",
                transition: "all 0.2s",
              }}
              onMouseEnter={(el) => { if (active !== i) el.currentTarget.style.background = "rgba(255,255,255,0.04)"; }}
              onMouseLeave={(el) => { if (active !== i) el.currentTarget.style.background = "transparent"; }}
            >
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "0.875rem", color: active === i ? "#ffffff" : "#888888", margin: "0 0 0.2rem", transition: "color 0.2s" }}>{e.role}</p>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 400, fontSize: "0.78rem", color: active === i ? "#666" : "#444", margin: 0, transition: "color 0.2s" }}>{e.company}</p>
            </button>
          ))}
        </div>

        {/* Detail panel */}
        <motion.div
          key={active}
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          style={{ padding: "2rem 2rem 2rem" }}
        >
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: "0.75rem", marginBottom: "1.75rem" }}>
            <div>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "1.25rem", color: "#ffffff", margin: "0 0 0.3rem" }}>{exp.role}</p>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 500, fontSize: "0.925rem", color: exp.color, margin: 0 }}>{exp.company}</p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "0.35rem" }}>
              <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "0.8rem", color: "#666666", letterSpacing: "0.02em" }}>{exp.period}</span>
              <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "0.72rem", letterSpacing: "0.1em", textTransform: "uppercase", color: exp.color, background: `${exp.color}1a`, border: `1px solid ${exp.color}33`, borderRadius: "100px", padding: "0.2rem 0.65rem" }}>{exp.type}</span>
            </div>
          </div>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {exp.achievements.map((item, i) => (
              <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: "0.65rem" }}>
                <ChevronRight size={14} color={exp.color} style={{ marginTop: "4px", minWidth: "14px" }} />
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 400, fontSize: "0.9rem", color: "#888888", lineHeight: 1.7 }}>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </motion.div>

      <style>{`
        @media (max-width: 680px) {
          .experience-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
