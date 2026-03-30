type ContactValues = {
  sender: string;
  message: string;
};

type Props = {
  data: ContactValues;
  onClose: () => void;
  theme: string;
};

export default function SubmissionModal({ data, onClose, theme }: Props) {
  const isDark = theme === "dark";
  const isNeon = theme === "neon" || theme === "ocean";

  const modalBg = isDark
    ? "#1e293b"
    : isNeon
    ? "rgba(2, 44, 67, 0.95)"
    : "#ffffff";

  const boxBg = isDark
    ? "#0f172a"
    : isNeon
    ? "rgba(255,255,255,0.08)"
    : "#f8fafc";

  const headingColor = "#f8fafc";
  const textColor = isDark || isNeon ? "#cbd5e1" : "#475569";
  const borderColor = isDark ? "#334155" : isNeon ? "#38bdf8" : "#e5e7eb";

  const buttonBg = isNeon
    ? "linear-gradient(135deg, #38bdf8, #0284c7)"
    : "linear-gradient(135deg, #3b82f6, #2563eb)";

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.6)",
        display: "grid",
        placeItems: "center",
        padding: "20px",
        zIndex: 1000,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: "520px",
          background: modalBg,
          border: `1px solid ${borderColor}`,
          borderRadius: "24px",
          padding: "28px",
          boxShadow: "0 20px 40px rgba(0,0,0,0.35)",
          backdropFilter: isNeon ? "blur(12px)" : "none",
        }}
      >
        <h2
          style={{
            marginTop: 0,
            marginBottom: "12px",
            color: headingColor,
          }}
        >
          Message Submitted
        </h2>

        <p
          style={{
            color: textColor,
            marginBottom: "20px",
            lineHeight: 1.7,
          }}
        >
          Your contact form was submitted successfully.
        </p>

        <div
          style={{
            display: "grid",
            gap: "14px",
            background: boxBg,
            border: `1px solid ${borderColor}`,
            borderRadius: "16px",
            padding: "18px",
          }}
        >
          <div>
            <p
              style={{
                marginBottom: "6px",
                fontWeight: 700,
                color: headingColor,
              }}
            >
              Sender
            </p>
            <p style={{ margin: 0, color: textColor }}>{data.sender}</p>
          </div>

          <div>
            <p
              style={{
                marginBottom: "6px",
                fontWeight: 700,
                color: headingColor,
              }}
            >
              Message
            </p>
            <p
              style={{
                margin: 0,
                color: textColor,
                lineHeight: 1.7,
                whiteSpace: "pre-wrap",
              }}
            >
              {data.message}
            </p>
          </div>
        </div>

        <button
          onClick={onClose}
          style={{
            marginTop: "20px",
            padding: "12px 18px",
            borderRadius: "12px",
            border: "none",
            cursor: "pointer",
            fontWeight: 700,
            color: "#ffffff",
            background: buttonBg,
          }}
        >
          Close
        </button>
      </div>
    </div>
  );
}