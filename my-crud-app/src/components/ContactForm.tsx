import { useForm, type SubmitHandler } from "react-hook-form";

type ContactValues = {
  sender: string;
  message: string;
};

type Props = {
  onSubmitSuccess: (data: ContactValues) => void;
  theme: string;
};

export default function ContactForm({ onSubmitSuccess, theme }: Props) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>();

  const isDark = theme === "dark";
  const isNeon = theme === "neon" || theme === "ocean";

  const cardBg = isDark
    ? "#1e293b"
    : isNeon
    ? "rgba(255,255,255,0.1)"
    : "#ffffff";

  const inputBg = isDark
    ? "#0f172a"
    : isNeon
    ? "rgba(255,255,255,0.9)"
    : "#ffffff";

  const headingColor = isDark || isNeon ? "#f8fafc" : "#0f172a";
  const textColor = isDark || isNeon ? "#cbd5e1" : "#475569";
  const borderColor = isDark ? "#334155" : isNeon ? "#38bdf8" : "#e5e7eb";

  const buttonBg = isNeon
    ? "linear-gradient(135deg, #38bdf8, #0284c7)"
    : "linear-gradient(135deg, #3b82f6, #2563eb)";

  const onSubmit: SubmitHandler<ContactValues> = (data) => {
    onSubmitSuccess(data);
    reset();
  };

  return (
    <div
      style={{
        backgroundColor: cardBg,
        border: `1px solid ${borderColor}`,
        borderRadius: "20px",
        padding: "28px",
        boxShadow: "0 10px 24px rgba(15, 23, 42, 0.08)",
        backdropFilter: isNeon ? "blur(10px)" : "none",
      }}
    >
      <h2 style={{ marginTop: 0, marginBottom: "12px", color: headingColor }}>
        Send Me a Message
      </h2>

      <p
        style={{
          color: textColor,
          lineHeight: 1.8,
          marginBottom: "24px",
        }}
      >
        Fill out the form below. After submission, your message will appear in a
        styled modal.
      </p>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div style={{ marginBottom: "16px" }}>
          <label
            htmlFor="sender"
            style={{
              color: headingColor,
              display: "block",
              marginBottom: "8px",
              fontWeight: 600,
            }}
          >
            Sender Name
          </label>

          <input
            id="sender"
            type="text"
            placeholder="Enter your name"
            {...register("sender", {
              required: "Sender name is required",
              minLength: {
                value: 2,
                message: "Sender name must be at least 2 characters",
              },
            })}
            style={{
              width: "100%",
              padding: "12px 14px",
              borderRadius: "10px",
              border: `1px solid ${errors.sender ? "#ef4444" : borderColor}`,
              backgroundColor: inputBg,
              color: isDark ? "#f8fafc" : "#0f172a",
              outline: "none",
            }}
          />

          {errors.sender && (
            <p style={{ color: "#ef4444", marginTop: "8px", marginBottom: 0 }}>
              {errors.sender.message}
            </p>
          )}
        </div>

        <div style={{ marginBottom: "16px" }}>
          <label
            htmlFor="message"
            style={{
              color: headingColor,
              display: "block",
              marginBottom: "8px",
              fontWeight: 600,
            }}
          >
            Message
          </label>

          <textarea
            id="message"
            rows={5}
            placeholder="Write your message here"
            {...register("message", {
              required: "Message is required",
              minLength: {
                value: 10,
                message: "Message must be at least 10 characters",
              },
            })}
            style={{
              width: "100%",
              padding: "12px 14px",
              borderRadius: "10px",
              border: `1px solid ${errors.message ? "#ef4444" : borderColor}`,
              backgroundColor: inputBg,
              color: isDark ? "#f8fafc" : "#0f172a",
              outline: "none",
              resize: "vertical",
            }}
          />

          {errors.message && (
            <p style={{ color: "#ef4444", marginTop: "8px", marginBottom: 0 }}>
              {errors.message.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          style={{
            background: buttonBg,
            color: "white",
            padding: "10px 16px",
            borderRadius: "10px",
            border: "none",
            fontWeight: 700,
            cursor: "pointer",
            boxShadow: isNeon
              ? "0 0 14px rgba(56,189,248,0.35)"
              : "0 10px 24px rgba(37, 99, 235, 0.25)",
          }}
        >
          Submit
        </button>
      </form>
    </div>
  );
}