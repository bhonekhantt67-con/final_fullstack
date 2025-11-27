"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";

export default function NewProductPage() {
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    image_url: "",
    stock_quantity: ""
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const { user, getToken, isAdmin } = useAuth();

  useEffect(() => {
    if (!user) {
      router.push("/login");
      return;
    }
    if (!isAdmin()) {
      setError("You need admin privileges to create products");
      return;
    }
  }, [user, isAdmin, router]);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function onSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      const token = getToken();
      console.log('Sending token:', token); // Debug log
      
      const res = await fetch("/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...form,
          price: parseFloat(form.price),
          stock_quantity: parseInt(form.stock_quantity),
        }),
      });

      const data = await res.json();
      console.log('Response status:', res.status); // Debug log
      console.log('Response data:', data); // Debug log
      
      if (!res.ok) throw new Error(data.error || "Create failed");

      router.push(`/products/${data.id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  if (!user) {
    return <div>Loading...</div>;
  }

  if (!isAdmin()) {
    return (
      <div style={{ maxWidth: 600, margin: "50px auto", textAlign: "center" }}>
        <h2>Access Denied</h2>
        <p>You need admin privileges to create products.</p>
        <p>Your role: {user.role}</p>
        <Link href="/products">Back to Products</Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 600, margin: "24px auto", padding: 20 }}>
      <h1>Create New Product</h1>
      <form onSubmit={onSubmit} style={{ display: "grid", gap: 12 }}>
        <input
          name="name"
          placeholder="Product Name"
          value={form.name}
          onChange={onChange}
          required
        />
        <textarea
          name="description"
          placeholder="Description"
          rows={4}
          value={form.description}
          onChange={onChange}
          required
        />
        <input
          name="price"
          type="number"
          step="0.01"
          placeholder="Price"
          value={form.price}
          onChange={onChange}
          required
        />
        <select
          name="category"
          value={form.category}
          onChange={onChange}
          required
        >
          <option value="">Select Category</option>
          <option value="Kitchen Appliances">Kitchen Appliances</option>
          <option value="Cleaning Appliances">Cleaning Appliances</option>
          <option value="Laundry Appliances">Laundry Appliances</option>
          <option value="Air Quality">Air Quality</option>
        </select>
        <input
          name="image_url"
          placeholder="Image URL"
          value={form.image_url}
          onChange={onChange}
          required
        />
        <input
          name="stock_quantity"
          type="number"
          placeholder="Stock Quantity"
          value={form.stock_quantity}
          onChange={onChange}
          required
        />
        <button disabled={saving}>
          {saving ? "Saving..." : "Create Product"}
        </button>
        {error && <div style={{ color: "crimson" }}>{error}</div>}
      </form>
      <p style={{ marginTop: 20 }}>
        <Link href="/products">Back to Products</Link>
      </p>
    </div>
  );
}