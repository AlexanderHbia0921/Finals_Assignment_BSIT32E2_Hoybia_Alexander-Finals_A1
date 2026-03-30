import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />

      <main
        style={{
          minHeight: "70vh",
          display: "grid",
          placeItems: "center",
          textAlign: "center",
          padding: "24px",
          background: "linear-gradient(135deg, #eff6ff, #f8fafc)",
        }}
      >
        <div
          style={{
            backgroundColor: "#ffffff",
            padding: "40px 28px",
            borderRadius: "24px",
            border: "1px solid #e5e7eb",
            boxShadow: "0 12px 30px rgba(15, 23, 42, 0.08)",
            maxWidth: "520px",
            width: "100%",
          }}
        >
          <p
            style={{
              margin: "0 0 8px",
              fontSize: "0.9rem",
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#3b82f6",
            }}
          >
            Page Not Found
          </p>

          <h1
            style={{
              fontSize: "4rem",
              margin: "0 0 12px",
              color: "#0f172a",
            }}
          >
            404
          </h1>

          <p
            style={{
              margin: "0 0 24px",
              color: "#475569",
              lineHeight: 1.8,
            }}
          >
            Sorry, the page you are looking for does not exist or may have been
            moved to another location.
          </p>

          <Link
            to="/"
            style={{
              display: "inline-block",
              textDecoration: "none",
              backgroundColor: "#2563eb",
              color: "#ffffff",
              padding: "12px 18px",
              borderRadius: "12px",
              fontWeight: 700,
              boxShadow: "0 8px 20px rgba(37, 99, 235, 0.2)",
            }}
          >
            Go Back Home
          </Link>
        </div>
      </main>

      <Footer />
    </>
  );
}