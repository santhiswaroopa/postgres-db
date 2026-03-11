import Link from "next/link";

export default function HomePage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #f8fafc, #eef2ff)",
        fontFamily: "Arial, sans-serif",
        padding: "20px",
      }}
    >
      <div
        style={{
          backgroundColor: "#ffffff",
          padding: "40px",
          borderRadius: "18px",
          boxShadow: "0 10px 30px rgba(15, 23, 42, 0.08)",
          textAlign: "center",
          maxWidth: "500px",
          width: "100%",
          border: "1px solid #e2e8f0",
        }}
      >
        <h1
          style={{
            marginBottom: "12px",
            color: "#0f172a",
            fontSize: "32px",
          }}
        >
          Welcome
        </h1>

        <p
          style={{
            color: "#475569",
            fontSize: "16px",
            marginBottom: "24px",
          }}
        >
          Open the student management dashboard to view and manage records.
        </p>

        <Link
          href="/students"
          style={{
            display: "inline-block",
            textDecoration: "none",
            backgroundColor: "#4f46e5",
            color: "#ffffff",
            padding: "12px 22px",
            borderRadius: "10px",
            fontWeight: 600,
          }}
        >
          Go to Students Page
        </Link>
      </div>
    </div>
  );
}