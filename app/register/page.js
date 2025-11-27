"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Registration failed");
      }

      router.push("/login");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1518983682921-e8a9e4177988?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y29tcGFueSUyMHdhbGxwYXBlcnxlbnwwfHwwfHx8MA%3D%3D')", // <-- replace with your image path
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "2rem",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          background: "rgba(255,255,255,0.15)",
          backdropFilter: "blur(20px)",
          padding: "3rem 2rem",
          borderRadius: "1.5rem",
          boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
          textAlign: "center",
        }}
      >
        {/* Icon */}
        <div
          style={{
            width: "70px",
            height: "70px",
            margin: "0 auto 1.5rem",
            background: "rgba(255,255,255,0.3)",
            borderRadius: "50%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            boxShadow: "0 0 15px rgba(255,255,255,0.4)",
          }}
        >
          <span style={{ fontSize: "2rem", color: "white" }}>⏻</span>
        </div>

        <h2
          style={{
            fontSize: "1.75rem",
            fontWeight: "700",
            color: "white",
            marginBottom: "1.5rem",
          }}
        >
          Create Your Account
        </h2>

        <form onSubmit={onSubmit}>
          {/* Name Input */}
          <input
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={form.name}
            onChange={onChange}
            required
            disabled={loading}
            style={{
              width: "100%",
              padding: "0.9rem 1rem",
              borderRadius: "1rem",
              border: "1px solid rgba(255,255,255,0.4)",
              background: "rgba(255,255,255,0.25)",
              color: "white",
              marginBottom: "1rem",
              fontSize: "0.9rem",
            }}
          />

          {/* Email Input */}
          <input
            type="email"
            name="email"
            placeholder="name@mail.com"
            value={form.email}
            onChange={onChange}
            required
            disabled={loading}
            style={{
              width: "100%",
              padding: "0.9rem 1rem",
              borderRadius: "1rem",
              border: "1px solid rgba(255,255,255,0.4)",
              background: "rgba(255,255,255,0.25)",
              color: "white",
              marginBottom: "1rem",
              fontSize: "0.9rem",
            }}
          />

          {/* Password Input */}
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={onChange}
            required
            disabled={loading}
            style={{
              width: "100%",
              padding: "0.9rem 1rem",
              borderRadius: "1rem",
              border: "1px solid rgba(255,255,255,0.4)",
              background: "rgba(255,255,255,0.25)",
              color: "white",
              marginBottom: "1rem",
              fontSize: "0.9rem",
            }}
          />

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "0.9rem",
              borderRadius: "1rem",
              background: "white",
              color: "#1e293b",
              fontWeight: "700",
              fontSize: "1rem",
              cursor: "pointer",
              boxShadow: "0 5px 12px rgba(0,0,0,0.2)",
              marginBottom: "1rem",
            }}
          >
            Create Account
          </button>

          {error && (
            <p style={{ color: "#ffcccc", fontSize: "0.9rem" }}>
              {error}
            </p>
          )}
        </form>

        {/* Sign Up */}
        <p
          style={{
            color: "white",
            marginTop: "1.5rem",
            fontSize: "0.9rem",
          }}
        >
          Already have an account?{" "}
          <Link href="/login" style={{ color: "#dbeafe" }}>
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
