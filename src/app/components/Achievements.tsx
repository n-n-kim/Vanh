import { motion } from "motion/react";
import { Trophy, Medal, Star } from "lucide-react";

const achievements = [
  {
    prize: "A Prize",
    program: "KQM-AR 2024",
    full: "UEH Scientific Research Program",
    icon: Trophy,
    color: "#f59e0b",
    year: "2024",
    desc: "Achieved the highest prize tier in the KQM-AR scientific research competition at UEH.",
  },
  {
    prize: "C Prize",
    program: "Young Science Researchers",
    full: "UEH Young Science Researchers Program 2025",
    icon: Medal,
    color: "#10b981",
    year: "2025",
    desc: "Recognized for original research contribution in the UEH Young Science Researchers Program.",
  },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

export function Achievements() {
  return (
    <section
      id="achievements"
      style={{
        padding: "clamp(5rem, 10vw, 9rem) 1.5rem",
        maxWidth: "1100px",
        margin: "0 auto",
      }}
    >
      <motion.p {...fadeUp(0)} style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 500, fontSize: "0.78rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#3b82f6", marginBottom: "1rem" }}>
        Achievements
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
        Recognition & Awards
      </motion.h2>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "1.25rem" }}>
        {achievements.map((a, i) => {
          const Icon = a.icon;
          return (
            <motion.div
              key={i}
              {...fadeUp(0.15 + i * 0.1)}
              style={{
                background: "#111111",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "16px",
                padding: "2rem",
                position: "relative",
                overflow: "hidden",
                transition: "border-color 0.2s, transform 0.2s",
              }}
              whileHover={{ y: -4, borderColor: `${a.color}33` } as any}
            >
              {/* Background glow */}
              <div style={{ position: "absolute", top: "-30%", right: "-10%", width: "200px", height: "200px", background: `radial-gradient(circle, ${a.color}0d 0%, transparent 70%)`, pointerEvents: "none" }} />

              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "1.5rem" }}>
                <div style={{ width: "52px", height: "52px", background: `${a.color}1a`, borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon size={22} color={a.color} />
                </div>
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "0.78rem", letterSpacing: "0.12em", textTransform: "uppercase", color: a.color, background: `${a.color}1a`, border: `1px solid ${a.color}33`, borderRadius: "100px", padding: "0.25rem 0.7rem" }}>{a.year}</span>
              </div>

              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "1.75rem", color: a.color, lineHeight: 1, margin: "0 0 0.5rem", letterSpacing: "-0.02em" }}>{a.prize}</p>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "1rem", color: "#ffffff", margin: "0 0 0.25rem" }}>{a.program}</p>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 400, fontSize: "0.8rem", color: "#555555", margin: "0 0 1.25rem" }}>{a.full}</p>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 400, fontSize: "0.875rem", color: "#777777", lineHeight: 1.65, margin: 0 }}>{a.desc}</p>

              <div style={{ display: "flex", gap: "3px", marginTop: "1.5rem" }}>
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={12} fill={a.color} color={a.color} style={{ opacity: j < (a.prize === "A Prize" ? 5 : 3) ? 1 : 0.2 }} />
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
