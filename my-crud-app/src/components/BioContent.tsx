import { useTheme } from "../context/ThemeContext";

export default function BioContent() {
  const { theme } = useTheme();

  const isDark = theme === "dark";
  const isOcean = theme === "neon";

  const heroBg = isDark
    ? "linear-gradient(135deg, #1e293b, #334155)"
    : isOcean
    ? "linear-gradient(135deg, #0f766e, #155e75)"
    : "linear-gradient(135deg, #2563eb, #7c3aed)";

  const cardBg = isDark
    ? "#0f172a"
    : isOcean
    ? "rgba(255,255,255,0.12)"
    : "#ffffff";

  const softCardBg = isDark
    ? "#1e293b"
    : isOcean
    ? "rgba(255,255,255,0.1)"
    : "#ffffff";

  const borderColor = isDark ? "#334155" : isOcean ? "#7dd3fc" : "#e2e8f0";
  const headingColor = isDark || isOcean ? "#f8fafc" : "#0f172a";
  const textColor = isDark || isOcean ? "#cbd5e1" : "#475569";

  return (
    <section
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "32px",
      }}
    >
      <div
        style={{
          padding: "40px",
          borderRadius: "24px",
          background: heroBg,
          color: "#ffffff",
          boxShadow: "0 15px 40px rgba(0,0,0,0.15)",
          border: `1px solid ${borderColor}`,
        }}
      >
        <h1 style={{ margin: 0, fontSize: "32px", color: "#ffffff" }}>
          Alexander C. Hoybia
        </h1>
        <p style={{ marginTop: "10px", opacity: 0.9, color: "#e2e8f0" }}>
          BSIT Student • Aspiring Full-Stack Developer
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: "24px",
        }}
      >
        <div
          style={{
            background: cardBg,
            backdropFilter: isOcean ? "blur(10px)" : "none",
            border: `1px solid ${borderColor}`,
            borderRadius: "20px",
            padding: "28px",
            boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
          }}
        >
          <h2 style={{ marginTop: 0, color: headingColor }}>About Me</h2>

          <p style={{ color: textColor, lineHeight: 1.8 }}>
            Hi! I’m <strong>Alexander C. Hoybia</strong>, a 3rd year Information
            Technology student passionate about software development and
            building real-world systems. I enjoy working with modern tools like
            React, TypeScript, and backend technologies.
          </p>

          <p style={{ color: textColor, lineHeight: 1.8 }}>
            I am currently focusing on full-stack development, database-driven
            applications, and information assurance. I like solving problems
            and turning ideas into functional systems.
          </p>

          <p style={{ color: textColor, lineHeight: 1.8, marginBottom: 0 }}>
            Every project I build helps me grow as a developer and improve my
            skills in coding, system design, and debugging.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          {[
            {
              title: "Skills",
              text: "React, TypeScript, JavaScript, HTML, CSS, Backend & Databases",
            },
            {
              title: "Focus",
              text: "Full-stack development and system design",
            },
            {
              title: "Interest",
              text: "Security, backend systems, game dev",
            },
            {
              title: "Goal",
              text: "Become a professional full-stack developer",
            },
          ].map((item) => (
            <div
              key={item.title}
              style={{
                padding: "18px",
                borderRadius: "16px",
                background: softCardBg,
                border: `1px solid ${borderColor}`,
                boxShadow: "0 6px 15px rgba(0,0,0,0.05)",
                backdropFilter: isOcean ? "blur(8px)" : "none",
              }}
            >
              <h4 style={{ margin: 0, color: headingColor }}>{item.title}</h4>
              <p style={{ marginTop: "6px", color: textColor }}>
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}