import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

export default function HeroSection() {
  const { theme } = useTheme();

  const isNeon = theme === "neon";

  const sectionBg = isNeon
    ? "linear-gradient(135deg, #022c43, #075985)"
    : "linear-gradient(135deg, #0f172a, #1e293b)";

  const accentColor = isNeon ? "#38bdf8" : "#60a5fa";
  const headingColor = isNeon ? "#ffffff" : "#f8fafc";
  const subTextColor = isNeon ? "#e0f2fe" : "#cbd5e1";

  return (
    <section
      style={{
        display: "grid",
        gridTemplateColumns: "1.2fr 1fr",
        gap: "32px",
        alignItems: "center",
        padding: "40px",
        background: sectionBg,
        borderRadius: "24px",
        boxShadow: isNeon
          ? "0 0 40px rgba(56,189,248,0.3)"
          : "0 20px 50px rgba(0,0,0,0.4)",
        border: isNeon
          ? "1px solid rgba(56,189,248,0.4)"
          : "1px solid #334155",
      }}
    >
      {/* LEFT SIDE */}
      <div>
        <p
          style={{
            color: accentColor,
            fontWeight: 700,
            marginBottom: "12px",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            fontSize: "0.9rem",
            textShadow: isNeon
              ? "0 0 8px rgba(56,189,248,0.9)"
              : "none",
          }}
        >
          Hello, I’m Alexander C. Hoybia
        </p>

        <h2
          style={{
            fontSize: "clamp(2.2rem, 5vw, 4.5rem)",
            lineHeight: 1.2,
            margin: "0 0 18px",
            color: headingColor,
            fontWeight: 800,
            letterSpacing: "0.02em",
            textShadow: isNeon
              ? "0 0 12px rgba(56,189,248,0.8), 0 0 30px rgba(56,189,248,0.5)"
              : "none",
          }}
        >
          I build simple, modern, and user-friendly digital experiences.
        </h2>

        <p
          style={{
            color: subTextColor,
            lineHeight: 1.9,
            fontSize: "1.05rem",
            marginBottom: "28px",
            maxWidth: "620px",
            fontWeight: 500,
          }}
        >
          I am a 3rd year BSIT student who enjoys learning modern development,
          building projects, and improving my skills in frontend, backend, and
          database-driven systems.
        </p>

        {/* BUTTONS */}
        <div
          style={{
            display: "flex",
            gap: "14px",
            flexWrap: "wrap",
          }}
        >
          <Link
            to="/about"
            style={{
              textDecoration: "none",
              background: isNeon
                ? "linear-gradient(135deg, #38bdf8, #0284c7)"
                : "linear-gradient(135deg, #3b82f6, #2563eb)",
              color: "#ffffff",
              padding: "13px 20px",
              borderRadius: "14px",
              fontWeight: 700,
              boxShadow: isNeon
                ? "0 0 15px rgba(56,189,248,0.8)"
                : "0 10px 24px rgba(37, 99, 235, 0.25)",
            }}
          >
            About
          </Link>

          <Link
            to="/contact"
            style={{
              textDecoration: "none",
              backgroundColor: isNeon
                ? "rgba(56,189,248,0.1)"
                : "rgba(255,255,255,0.08)",
              color: "#ffffff",
              border: isNeon
                ? "1px solid rgba(56,189,248,0.5)"
                : "1px solid rgba(255,255,255,0.18)",
              padding: "13px 20px",
              borderRadius: "14px",
              fontWeight: 700,
              backdropFilter: "blur(8px)",
              boxShadow: isNeon
                ? "0 0 10px rgba(56,189,248,0.5)"
                : "none",
            }}
          >
            Contact
          </Link>
        </div>
      </div>

      {/* RIGHT CARD */}
      <div
        style={{
          background: isNeon
            ? "rgba(56,189,248,0.08)"
            : "rgba(255,255,255,0.06)",
          border: isNeon
            ? "1px solid rgba(56,189,248,0.4)"
            : "1px solid rgba(255,255,255,0.12)",
          borderRadius: "28px",
          padding: "24px",
          backdropFilter: "blur(12px)",
          boxShadow: isNeon
            ? "0 0 25px rgba(56,189,248,0.3)"
            : "0 18px 45px rgba(0,0,0,0.18)",
        }}
      >
        <div
          style={{
            background: isNeon ? "#022c43" : "#0f172a",
            borderRadius: "22px",
            padding: "26px",
            border: isNeon
              ? "1px solid rgba(56,189,248,0.5)"
              : "1px solid #334155",
          }}
        >
          <h3
            style={{
              marginTop: 0,
              marginBottom: "18px",
              color: "#ffffff",
              fontSize: "1.7rem",
              textAlign: "center",
              textShadow: isNeon
                ? "0 0 10px rgba(56,189,248,0.8)"
                : "none",
            }}
          >
            Quick Snapshot
          </h3>

          <div style={{ display: "grid", gap: "18px" }}>
            <div>
              <p style={{ fontWeight: 700, color: "#ffffff" }}>
                Currently learning
              </p>
              <p style={{ color: subTextColor }}>
                React, TypeScript, React Router, backend development
              </p>
            </div>

            <div>
              <p style={{ fontWeight: 700, color: "#ffffff" }}>
                Interests
              </p>
              <p style={{ color: subTextColor }}>
                Full-stack, databases, clean UI design
              </p>
            </div>

            <div>
              <p style={{ fontWeight: 700, color: "#ffffff" }}>
                Goal
              </p>
              <p style={{ color: subTextColor }}>
                Become a confident full-stack developer
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}