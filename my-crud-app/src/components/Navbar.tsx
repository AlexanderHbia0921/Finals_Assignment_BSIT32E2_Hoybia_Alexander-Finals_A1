import { NavLink } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

export default function Navbar() {
  const { theme, setTheme } = useTheme();

  const isDark = theme === "dark";
  const isNeon = theme === "neon";

  const navBg = isDark
    ? "rgba(15, 23, 42, 0.9)"
    : isNeon
    ? "rgba(8, 47, 73, 0.85)"
    : "rgba(255,255,255,0.95)";

  const borderColor = isDark ? "#334155" : isNeon ? "#7dd3fc" : "#e5e7eb";
  const logoColor = isDark || isNeon ? "#e5e7eb" : "#111827";
  const inactiveColor = isDark || isNeon ? "#cbd5e1" : "#374151";
  const activeBg = isNeon ? "#0284c7" : "#2563eb";

  const linkStyle = ({ isActive }: { isActive: boolean }) => ({
    textDecoration: "none",
    color: isActive ? "#ffffff" : inactiveColor,
    backgroundColor: isActive ? activeBg : "transparent",
    fontWeight: isActive ? 700 : 600,
    padding: "10px 16px",
    borderRadius: "999px",
    transition: "all 0.2s ease",
  });

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 10,
        backgroundColor: navBg,
        backdropFilter: "blur(8px)",
        borderBottom: `1px solid ${borderColor}`,
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "14px 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            fontWeight: 800,
            fontSize: "1.05rem",
            color: logoColor,
          }}
        >
          My Portfolio
        </div>

        <div
          style={{
            display: "flex",
            gap: "10px",
            flexWrap: "wrap",
            alignItems: "center",
          }}
        >
          <NavLink to="/" style={linkStyle}>
            Home
          </NavLink>
          <NavLink to="/about" style={linkStyle}>
            About Me
          </NavLink>
          <NavLink to="/contact" style={linkStyle}>
            Contact Me
          </NavLink>

          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value as "light" | "dark" | "neon")}
            style={{
              marginLeft: "10px",
              padding: "6px 10px",
              borderRadius: "8px",
              border: `1px solid ${borderColor}`,
              backgroundColor: isDark
                ? "#1e293b"
                : isNeon
                ? "#0f766e"
                : "#ffffff",
              color: logoColor,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
            <option value="neon">Neon</option>
          </select>
        </div>
      </div>
    </nav>
  );
}