export function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid rgba(255,255,255,0.06)",
        padding: "2rem 1.5rem",
        textAlign: "center",
      }}
    >
      <p
        style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontWeight: 400,
          fontSize: "0.82rem",
          color: "#444444",
          margin: 0,
          letterSpacing: "0.02em",
        }}
      >
        Designed and Built by{" "}
        <span style={{ color: "#666666" }}>Nguyen Viet Anh</span>
        <span style={{ color: "#3b82f6", margin: "0 0.25rem" }}>·</span>
        {new Date().getFullYear()}
      </p>
    </footer>
  );
}
