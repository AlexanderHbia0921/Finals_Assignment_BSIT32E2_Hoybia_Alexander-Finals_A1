import { useTheme } from "../context/ThemeContext";

export default function Footer() {
  const { theme } = useTheme();

  const isDark = theme === "dark";
  const isNeon = theme === "neon";

  const bgColor = isDark
    ? "#0f172a"
    : isNeon
    ? "rgba(255,255,255,0.1)"
    : "#f9fafb";

  const borderColor = isDark ? "#334155" : isNeon ? "#7dd3fc" : "#e5e7eb";
  const headingColor = isDark || isNeon ? "#f8fafc" : "#111827";
  const textColor = isDark || isNeon ? "#cbd5e1" : "#6b7280";

  return (
    <footer
      style={{
        borderTop: `1px solid ${borderColor}`,
        marginTop: "48px",
        backgroundColor: bgColor,
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "24px 20px",
          textAlign: "center",
          color: textColor,
          lineHeight: 1.7,
        }}
      >
        <p
          style={{
            margin: "0 0 6px",
            fontWeight: 600,
            color: headingColor,
          }}
        >
          Thanks for visiting my personal website
        </p>
        <p style={{ margin: 0 }}>
          © 2026 Alexander C. Hoybia. Built with React and TypeScript.
        </p>
      </div>
    </footer>
  );
}