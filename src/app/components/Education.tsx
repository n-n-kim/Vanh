import { motion } from "motion/react";
import { GraduationCap, Award, FlaskConical } from "lucide-react";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

export function Education() {
  return (
    <section
      id="education"
      style={{
        padding: "clamp(5rem, 10vw, 9rem) 1.5rem",
        background: "rgba(255,255,255,0.015)",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <motion.p {...fadeUp(0)} style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 500, fontSize: "0.78rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#3b82f6", marginBottom: "1rem" }}>
          Education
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
          Academic Foundation
        </motion.h2>

        <motion.div
          {...fadeUp(0.2)}
          style={{
            background: "#111111",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: "16px",
            padding: "clamp(1.75rem, 4vw, 2.5rem)",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "2.5rem",
            alignItems: "start",
          }}
        >
          {/* Left: school info */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.25rem" }}>
              <div style={{ width: "44px", height: "44px", background: "rgba(59,130,246,0.12)", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <GraduationCap size={20} color="#3b82f6" />
              </div>
              <div>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "1.05rem", color: "#ffffff", margin: 0 }}>University of Economics Ho Chi Minh City</p>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 400, fontSize: "0.8rem", color: "#666666", margin: 0 }}>UEH · Ho Chi Minh City, Vietnam</p>
              </div>
            </div>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 400, fontSize: "0.9rem", color: "#888888", marginBottom: "0.5rem" }}>
              <span style={{ color: "#eaeaea", fontWeight: 500 }}>Major:</span> Commercial Business
            </p>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 400, fontSize: "0.9rem", color: "#888888", marginBottom: "0.5rem" }}>
              <span style={{ color: "#eaeaea", fontWeight: 500 }}>Status:</span> Undergraduate
            </p>
          </div>

          {/* Center: GPA */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <div style={{ background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.18)", borderRadius: "12px", padding: "1.25rem", textAlign: "center" }}>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "2.75rem", color: "#3b82f6", lineHeight: 1, margin: "0 0 0.25rem" }}>3.54</p>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 500, fontSize: "0.8rem", color: "#555", letterSpacing: "0.1em", textTransform: "uppercase", margin: 0 }}>GPA / 4.0</p>
            </div>
            {/* GPA bar */}
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.4rem" }}>
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "0.78rem", color: "#666" }}>Academic Performance</span>
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "0.78rem", color: "#3b82f6" }}>88.5%</span>
              </div>
              <div style={{ height: "4px", background: "rgba(255,255,255,0.08)", borderRadius: "4px", overflow: "hidden" }}>
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "88.5%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
                  style={{ height: "100%", background: "linear-gradient(90deg, #3b82f6, #60a5fa)", borderRadius: "4px" }}
                />
              </div>
            </div>
          </div>

          {/* Right: extra */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "0.85rem", color: "#eaeaea", letterSpacing: "0.05em", textTransform: "uppercase", margin: "0 0 0.5rem" }}>Highlights</p>
            {[
              { icon: Award, text: "iCOB 2024 Scientific Research Conference Participant" },
              { icon: FlaskConical, text: "Research-oriented mindset with published academic work" },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem" }}>
                  <div style={{ width: "28px", height: "28px", minWidth: "28px", background: "rgba(59,130,246,0.1)", borderRadius: "6px", display: "flex", alignItems: "center", justifyContent: "center", marginTop: "1px" }}>
                    <Icon size={13} color="#3b82f6" />
                  </div>
                  <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 400, fontSize: "0.875rem", color: "#888888", lineHeight: 1.6, margin: 0 }}>{item.text}</p>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
