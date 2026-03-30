import { Link } from "react-router-dom";

export default function HeroSection() {
  return (
    <section
    style={{
      display: "grid",
      gridTemplateColumns: "1.2fr 1fr",
      gap: "32px",
      alignItems: "center",
      padding: "40px",
      background: "#155e75", // your current blue
      borderRadius: "24px", // ✅ EDGE
      boxShadow: "0 20px 50px rgba(0,0,0,0.4)", // ✅ DEPTH
  }}
>
      <div>
        <p
          style={{
            color: "#60a5fa",
            fontWeight: 700,
            marginBottom: "12px",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            fontSize: "0.9rem",
          }}
        >
          Hello, I’m Alexander C. Hoybia
        </p>

        <h2
          style={{
            fontSize: "clamp(2.2rem, 5vw, 4.5rem)",
            lineHeight: 1.2,
            margin: "0 0 18px",
            color: "#f8fafc",
            maxWidth: "800px",
          }}
        >
          I build simple, modern, and user-friendly digital experiences.
        </h2>

        <p
          style={{
            color: "#cbd5e1",
            lineHeight: 1.9,
            fontSize: "1.05rem",
            marginBottom: "28px",
            maxWidth: "620px",
          }}
        >
          I am a 3rd year BSIT student who enjoys learning modern development,
          building projects, and improving my skills in frontend, backend, and
          database-driven systems.
        </p>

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
              background: "linear-gradient(135deg, #3b82f6, #2563eb)",
              color: "#ffffff",
              padding: "13px 20px",
              borderRadius: "14px",
              fontWeight: 700,
              boxShadow: "0 10px 24px rgba(0, 151, 252, 0.25)",
            }}
          >
            About
          </Link>

          <Link
            to="/contact"
            style={{
              textDecoration: "none",
              backgroundColor: "rgba(248, 0, 0, 0.08)",
              color: "#ffffff",
              border: "1px solid rgba(255,255,255,0.18)",
              padding: "13px 20px",
              borderRadius: "14px",
              fontWeight: 700,
              backdropFilter: "blur(8px)",
            }}
          >
            Contact
          </Link>
        </div>
      </div>

      <div
        style={{
          background: "rgba(255,255,255,0.08)",
          border: "1px solid rgba(255,255,255,0.15)",
          borderRadius: "28px",
          padding: "24px",
          backdropFilter: "blur(12px)",
          boxShadow: "0 18px 45px rgba(0,0,0,0.18)",
        }}
      >
        <div
          style={{
            background: "rgba(255,255,255,0.92)",
            borderRadius: "22px",
            padding: "26px",
            border: "1px solid #e5e7eb",
          }}
        >
          <h3
            style={{
              marginTop: 0,
              marginBottom: "18px",
              color: "#0f172a",
              fontSize: "1.7rem",
              textAlign: "center",
            }}
          >
            Quick Snapshot
          </h3>

          <div style={{ display: "grid", gap: "18px" }}>
            <div>
              <p
                style={{
                  margin: "0 0 6px",
                  fontWeight: 700,
                  color: "#0f172a",
                  fontSize: "1rem",
                }}
              >
                Currently learning
              </p>
              <p style={{ margin: 0, color: "#475569", lineHeight: 1.7 }}>
                React, TypeScript, React Router, backend development, and
                reusable UI components
              </p>
            </div>

            <div>
              <p
                style={{
                  margin: "0 0 6px",
                  fontWeight: 700,
                  color: "#0f172a",
                  fontSize: "1rem",
                }}
              >
                Interests
              </p>
              <p style={{ margin: 0, color: "#475569", lineHeight: 1.7 }}>
                Full-stack development, database systems, clean design, and
                building responsive applications
              </p>
            </div>

            <div>
              <p
                style={{
                  margin: "0 0 6px",
                  fontWeight: 700,
                  color: "#0f172a",
                  fontSize: "1rem",
                }}
              >
                Goal
              </p>
              <p style={{ margin: 0, color: "#475569", lineHeight: 1.7 }}>
                To become a confident full-stack developer and create useful
                real-world projects
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}