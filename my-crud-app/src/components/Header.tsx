import { useTheme } from "../context/ThemeContext";

type HeaderProps = {
  title: string;
  subtitle: string;
};

export default function Header({ title, subtitle }: HeaderProps) {
  const { theme } = useTheme();

  const isDark = theme === "dark";
  const isNeon = theme === "neon";

  
  const titleColor = isNeon
    ? "#ffffff"
    : isDark
    ? "#f8fafc"
    : "#0f172a";

  const subtitleColor = isNeon
    ? "#bae6fd" 
    : isDark
    ? "#cbd5e1"
    : "#475569";

  const accentColor = isNeon ? "#38bdf8" : "#3b82f6";

  return (
    <header
      style={{
        textAlign: "center",
        padding: "56px 20px 24px",
      }}
    >
      <p
        style={{
          margin: "0 0 10px",
          color: accentColor,
          fontWeight: 700,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          fontSize: "0.85rem",
          textShadow: isNeon ? "0 0 8px rgba(56,189,248,0.8)" : "none",
        }}
      >
        Personal Website
      </p>

      <h1
        style={{
          fontSize: "clamp(2rem, 4vw, 3.2rem)",
          margin: "0 0 12px",
          color: titleColor,
          fontWeight: 800, 
          textShadow: isNeon
            ? "0 0 12px rgba(56,189,248,0.5)"
            : "none",
        }}
      >
        {title}
      </h1>

      <p
        style={{
          maxWidth: "700px",
          margin: "0 auto",
          color: subtitleColor,
          fontSize: "1.05rem",
          lineHeight: 1.7,
          fontWeight: isNeon ? 500 : 400, 
        }}
      >
        {subtitle}
      </p>
    </header>
  );
}