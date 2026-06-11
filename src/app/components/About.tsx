import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { MessageCircle, Lightbulb, Users, BarChart3 } from "lucide-react";

const traits = [
  { icon: MessageCircle, label: "Communication", desc: "Clear, confident communicator across all levels" },
  { icon: Lightbulb, label: "Problem Solving", desc: "Analytical approach to complex business challenges" },
  { icon: Users, label: "Relationship Building", desc: "Building lasting trust with clients and partners" },
  { icon: BarChart3, label: "Business Analysis", desc: "Data-informed strategy and market insight" },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

export function About() {
  return (
    <section
      id="about"
      style={{
        padding: "clamp(5rem, 10vw, 9rem) 1.5rem",
        maxWidth: "1100px",
        margin: "0 auto",
      }}
    >
      <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "4rem" }}>
        {/* Heading + text */}
        <div style={{ maxWidth: "720px" }}>
          <motion.p {...fadeUp(0)} style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 500, fontSize: "0.78rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#3b82f6", marginBottom: "1rem" }}>
            About Me
          </motion.p>
          <motion.h2
            {...fadeUp(0.1)}
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              lineHeight: 1.1,
              letterSpacing: "-0.025em",
              color: "#ffffff",
              margin: "0 0 2rem",
            }}
          >
            Building bridges between business and technology
          </motion.h2>
          {[
            "Proactive and adaptable business student at University of Economics Ho Chi Minh City with strong interests in Business Development, ERP Consulting, and B2B Sales.",
            "Experienced in account management, customer relationship building, market analysis, and cross-functional collaboration.",
            "Passionate about helping organizations solve business challenges through technology and strategic thinking.",
          ].map((para, i) => (
            <motion.p
              key={i}
              {...fadeUp(0.2 + i * 0.1)}
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 400,
                fontSize: "1rem",
                lineHeight: 1.85,
                color: "#888888",
                marginBottom: "1.1rem",
              }}
            >
              {para}
            </motion.p>
          ))}
        </div>

        {/* Trait cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "1rem",
          }}
        >
          {traits.map((t, i) => {
            const Icon = t.icon;
            return (
              <motion.div
                key={t.label}
                {...fadeUp(0.1 + i * 0.1)}
                style={{
                  background: "#111111",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: "12px",
                  padding: "1.5rem",
                  transition: "border-color 0.2s, transform 0.2s",
                  cursor: "default",
                }}
                whileHover={{ y: -4, borderColor: "rgba(59,130,246,0.3)" } as any}
              >
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    background: "rgba(59,130,246,0.12)",
                    borderRadius: "8px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "1rem",
                  }}
                >
                  <Icon size={18} color="#3b82f6" />
                </div>
                <p
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: 600,
                    fontSize: "0.95rem",
                    color: "#ffffff",
                    marginBottom: "0.4rem",
                  }}
                >
                  {t.label}
                </p>
                <p
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: 400,
                    fontSize: "0.85rem",
                    color: "#666666",
                    lineHeight: 1.6,
                  }}
                >
                  {t.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
