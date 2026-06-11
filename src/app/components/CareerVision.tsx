import { motion } from "motion/react";
import { GraduationCap, TrendingUp, Cpu, Globe, ArrowRight } from "lucide-react";

const steps = [
  {
    phase: "Now",
    label: "Business Student",
    desc: "UEH · Commercial Business · GPA 3.54",
    icon: GraduationCap,
    color: "#3b82f6",
    active: true,
  },
  {
    phase: "Next",
    label: "Sales B2B Professional",
    desc: "Enterprise account management & pipeline growth",
    icon: TrendingUp,
    color: "#8b5cf6",
    active: false,
  },
  {
    phase: "Then",
    label: "ERP / SAP Consultant",
    desc: "Bridging business process and technology solutions",
    icon: Cpu,
    color: "#10b981",
    active: false,
  },
  {
    phase: "Future",
    label: "Business Transformation Consultant",
    desc: "Driving enterprise-wide digital transformation",
    icon: Globe,
    color: "#f59e0b",
    active: false,
  },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

export function CareerVision() {
  return (
    <section
      id="vision"
      style={{
        padding: "clamp(5rem, 10vw, 9rem) 1.5rem",
        maxWidth: "1100px",
        margin: "0 auto",
      }}
    >
      <motion.p {...fadeUp(0)} style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 500, fontSize: "0.78rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#3b82f6", marginBottom: "1rem" }}>
        Career Vision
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
        Where I'm Heading
      </motion.h2>
      <motion.p {...fadeUp(0.15)} style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 400, fontSize: "1rem", color: "#666666", margin: "0 0 3.5rem", lineHeight: 1.7, maxWidth: "540px" }}>
        A clear roadmap from business foundations to enterprise technology consulting, guided by curiosity and ambition.
      </motion.p>

      {/* Desktop horizontal roadmap */}
      <div className="vision-desktop" style={{ display: "flex", alignItems: "stretch", gap: "0" }}>
        {steps.map((step, i) => {
          const Icon = step.icon;
          return (
            <motion.div
              key={i}
              {...fadeUp(0.15 + i * 0.12)}
              style={{
                flex: 1,
                position: "relative",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div
                style={{
                  background: step.active ? `${step.color}12` : "#111111",
                  border: `1px solid ${step.active ? step.color + "40" : "rgba(255,255,255,0.07)"}`,
                  borderRadius: "14px",
                  padding: "1.75rem 1.5rem",
                  height: "100%",
                  marginRight: i < steps.length - 1 ? "0.75rem" : "0",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.85rem",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {step.active && (
                  <div style={{ position: "absolute", top: "1rem", right: "1rem" }}>
                    <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "0.68rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: step.color, background: `${step.color}1a`, border: `1px solid ${step.color}33`, borderRadius: "100px", padding: "0.18rem 0.55rem" }}>Current</span>
                  </div>
                )}
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 500, fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: step.color }}>{step.phase}</span>
                <div style={{ width: "40px", height: "40px", background: `${step.color}1a`, borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon size={18} color={step.color} />
                </div>
                <div>
                  <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "0.95rem", color: "#ffffff", margin: "0 0 0.3rem", lineHeight: 1.3 }}>{step.label}</p>
                  <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 400, fontSize: "0.8rem", color: "#666666", lineHeight: 1.6, margin: 0 }}>{step.desc}</p>
                </div>
              </div>
              {i < steps.length - 1 && (
                <div style={{ position: "absolute", right: "-4px", top: "50%", transform: "translateY(-50%)", zIndex: 2 }}>
                  <ArrowRight size={14} color="#333" />
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Mobile vertical stack */}
      <div className="vision-mobile" style={{ display: "none", flexDirection: "column", gap: "0.85rem" }}>
        {steps.map((step, i) => {
          const Icon = step.icon;
          return (
            <motion.div
              key={i}
              {...fadeUp(0.1 + i * 0.1)}
              style={{
                background: step.active ? `${step.color}0d` : "#111111",
                border: `1px solid ${step.active ? step.color + "40" : "rgba(255,255,255,0.07)"}`,
                borderRadius: "12px",
                padding: "1.25rem",
                display: "flex",
                alignItems: "center",
                gap: "1rem",
              }}
            >
              <div style={{ width: "44px", height: "44px", minWidth: "44px", background: `${step.color}1a`, borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon size={20} color={step.color} />
              </div>
              <div>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 500, fontSize: "0.72rem", letterSpacing: "0.1em", textTransform: "uppercase", color: step.color, margin: "0 0 0.2rem" }}>{step.phase}</p>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "0.9rem", color: "#ffffff", margin: "0 0 0.2rem" }}>{step.label}</p>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 400, fontSize: "0.78rem", color: "#666", margin: 0 }}>{step.desc}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      <style>{`
        @media (max-width: 700px) {
          .vision-desktop { display: none !important; }
          .vision-mobile { display: flex !important; }
        }
      `}</style>
    </section>
  );
}
