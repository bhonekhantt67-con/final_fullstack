import Link from "next/link";

export default function Home() {
  return (
    <div style={{ maxWidth: 800, margin: "100px auto", textAlign: "center", padding: 20 }}>
      <h1 style={{ fontSize: "3em", marginBottom: 20 }}>Welcome to Electronic Shop</h1>
      <p style={{ fontSize: "1.2em", marginBottom: 30 }}>
        Your one-stop destination for all electronic gadgets and accessories
      </p>
      <div style={{ display: "flex", gap: 20, justifyContent: "center" }}>
        <Link href="/login" style={{ padding: "12px 24px", background: "#0070f3", color: "white", textDecoration: "none", borderRadius: 4 }}>
          Login
        </Link>
        <Link href="/register" style={{ padding: "12px 24px", background: "#333", color: "white", textDecoration: "none", borderRadius: 4 }}>
          Register
        </Link>
      </div>
    </div>
  );
}