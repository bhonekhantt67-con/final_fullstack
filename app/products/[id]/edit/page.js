"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";

export default function EditProductPage() {
  const { id } = useParams();
  const router = useRouter();
  const { user, getToken, isAdmin } = useAuth();
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    image_url: "",
    stock_quantity: ""
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) {
      router.push("/login");
      return;
    }
    fetchProduct();
  }, [id, user, router]);

  async function fetchProduct() {
    try {
      const res = await fetch(`/api/products/${id}`);
      if (res.ok) {
        const data = await res.json();
        setForm({
          name: data.name,
          description: data.description,
          price: data.price,
          category: data.category,
          image_url: data.image_url,
          stock_quantity: data.stock_quantity
        });
      } else {
        setError("Product not found");
      }
    } catch (err) {
      setError("Error fetching product");
    } finally {
      setLoading(false);
    }
  }

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function onSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      const token = getToken();
      const res = await fetch(`/api/products/${id}`, {
        method: "PUT",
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
      if (!res.ok) throw new Error(data.error || "Update failed");

      router.push(`/products/${id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <div>Loading...</div>;
  
  // Only allow admin to edit
  if (!isAdmin()) {
    return (
      <div style={{ maxWidth: 600, margin: "50px auto", textAlign: "center" }}>
        <h2>Access Denied</h2>
        <p>You need admin privileges to edit products.</p>
        <Link href="/products">Back to Products</Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 600, margin: "24px auto", padding: 20 }}>
      <h1>Edit Product</h1>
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
          {saving ? "Saving..." : "Update Product"}
        </button>
        {error && <div style={{ color: "crimson" }}>{error}</div>}
      </form>
      <p style={{ marginTop: 20 }}>
        <Link href={`/products/${id}`}>Cancel</Link>
      </p>
    </div>
  );
}