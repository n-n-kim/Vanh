import { motion } from "motion/react";
import { ArrowDown, Mail, Briefcase } from "lucide-react";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
});

export function Hero() {
  const scroll = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        padding: "0 1.5rem",
        textAlign: "center",
      }}
    >
      {/* Gradient background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(59,130,246,0.12) 0%, transparent 70%), radial-gradient(ellipse 60% 40% at 80% 80%, rgba(59,130,246,0.06) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />

      {/* Floating geometric shapes */}
      {[
        { size: 320, x: "-12%", y: "8%", opacity: 0.04, delay: 0 },
        { size: 180, x: "75%", y: "15%", opacity: 0.05, delay: 1.5 },
        { size: 100, x: "20%", y: "78%", opacity: 0.04, delay: 0.8 },
        { size: 60, x: "85%", y: "72%", opacity: 0.06, delay: 2 },
      ].map((s, i) => (
        <motion.div
          key={i}
          animate={{ y: [0, -18, 0], rotate: [0, 8, 0] }}
          transition={{ duration: 7 + i * 1.5, repeat: Infinity, ease: "easeInOut", delay: s.delay }}
          style={{
            position: "absolute",
            left: s.x,
            top: s.y,
            width: s.size,
            height: s.size,
            border: `1px solid rgba(59,130,246,${s.opacity * 5})`,
            borderRadius: i % 2 === 0 ? "50%" : "16px",
            opacity: s.opacity * 10,
            pointerEvents: "none",
          }}
        />
      ))}

      {/* Content */}
      <div style={{ position: "relative", zIndex: 1, maxWidth: "900px", width: "100%" }}>
        <motion.div {...fadeUp(0.1)}>
          <span
            style={{
              display: "inline-block",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 500,
              fontSize: "0.8rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#3b82f6",
              marginBottom: "1.5rem",
              padding: "0.35rem 1rem",
              border: "1px solid rgba(59,130,246,0.3)",
              borderRadius: "100px",
              background: "rgba(59,130,246,0.07)",
            }}
          >
            Open to Opportunities
          </span>
        </motion.div>

        <motion.h1
          {...fadeUp(0.2)}
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 800,
            fontSize: "clamp(2.8rem, 8vw, 6.5rem)",
            lineHeight: 1.0,
            letterSpacing: "-0.03em",
            color: "#ffffff",
            margin: "0 0 1rem",
          }}
        >
          Nguyen Viet Anh
        </motion.h1>

        <motion.p
          {...fadeUp(0.35)}
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 400,
            fontSize: "clamp(1rem, 2.5vw, 1.3rem)",
            color: "#888888",
            letterSpacing: "0.03em",
            margin: "0 0 1.5rem",
            lineHeight: 1.6,
          }}
        >
          Business Development&nbsp;&nbsp;·&nbsp;&nbsp;Sales B2B&nbsp;&nbsp;·&nbsp;&nbsp;Future ERP Consultant
        </motion.p>

        <motion.p
          {...fadeUp(0.45)}
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 400,
            fontSize: "clamp(0.95rem, 2vw, 1.125rem)",
            color: "#aaaaaa",
            maxWidth: "560px",
            margin: "0 auto 3rem",
            lineHeight: 1.75,
          }}
        >
          "I help businesses grow through relationship building, strategic thinking, and data-driven decision making."
        </motion.p>

        <motion.div
          {...fadeUp(0.55)}
          style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}
        >
          <button
            onClick={() => scroll("#experience")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 500,
              fontSize: "0.95rem",
              color: "#ffffff",
              background: "#3b82f6",
              border: "none",
              cursor: "pointer",
              padding: "0.85rem 1.75rem",
              borderRadius: "8px",
              transition: "all 0.2s",
              letterSpacing: "0.01em",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#2563eb";
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#3b82f6";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <Briefcase size={16} />
            View Experience
          </button>
          <button
            onClick={() => scroll("#contact")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 500,
              fontSize: "0.95rem",
              color: "#ffffff",
              background: "transparent",
              border: "1px solid rgba(255,255,255,0.15)",
              cursor: "pointer",
              padding: "0.85rem 1.75rem",
              borderRadius: "8px",
              transition: "all 0.2s",
              letterSpacing: "0.01em",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.35)";
              e.currentTarget.style.background = "rgba(255,255,255,0.05)";
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)";
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <Mail size={16} />
            Contact Me
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={() => scroll("#about")}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute",
          bottom: "2.5rem",
          left: "50%",
          transform: "translateX(-50%)",
          background: "none",
          border: "none",
          cursor: "pointer",
          color: "#444",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.4rem",
        }}
      >
        <span
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: "0.7rem",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "#444",
          }}
        >
          Scroll
        </span>
        <ArrowDown size={14} />
      </motion.button>
    </section>
  );
}
