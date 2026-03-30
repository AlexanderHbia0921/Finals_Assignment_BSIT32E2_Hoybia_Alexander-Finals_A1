export default function BioContent() {
  return (
    <section
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "32px",
      }}
    >
      {/* Hero / Header */}
      <div
        style={{
          padding: "40px",
          borderRadius: "24px",
          background: "linear-gradient(135deg, #2563eb, #7c3aed)",
          color: "#ffffff",
          boxShadow: "0 15px 40px rgba(0,0,0,0.15)",
        }}
      >
        <h1 style={{ margin: 0, fontSize: "32px" }}>
          Alexander C. Hoybia
        </h1>
        <p style={{ marginTop: "10px", opacity: 0.9 }}>
          BSIT Student • Aspiring Full-Stack Developer
        </p>
      </div>

      {/* Main Content */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: "24px",
        }}
      >
        {/* Story */}
        <div
          style={{
            background: "rgba(255,255,255,0.7)",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(255,255,255,0.3)",
            borderRadius: "20px",
            padding: "28px",
            boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
          }}
        >
          <h2 style={{ marginTop: 0 , color: "#000000" }}>About Me</h2>

          <p style={{ color: "#334155", lineHeight: 1.8 }}>
            Hi! I’m <strong>Alexander C. Hoybia</strong>, a 3rd year Information
            Technology student passionate about software development and
            building real-world systems. I enjoy working with modern tools
            like React, TypeScript, and backend technologies.
          </p>

          <p style={{ color: "#334155", lineHeight: 1.8 }}>
            I am currently focusing on full-stack development, database-driven
            applications, and information assurance. I like solving problems
            and turning ideas into functional systems.
          </p>

          <p style={{ color: "#334155", lineHeight: 1.8 }}>
            Every project I build helps me grow as a developer and improve my
            skills in coding, system design, and debugging.
          </p>
        </div>

        {/* Side Info */}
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
                background: "#ffffff",
                border: "1px solid #e2e8f0",
                boxShadow: "0 6px 15px rgba(0,0,0,0.05)",
              }}
            >
              {/* ✅ FIXED HERE */}
              <h4 style={{ margin: 0, color: "#0f172a" }}>
                {item.title}
              </h4>

              <p style={{ marginTop: "6px", color: "#475569" }}>
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}