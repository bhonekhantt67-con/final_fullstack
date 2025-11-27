"use client";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";

export default function ProductDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { user, getToken, isAdmin } = useAuth();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchProduct();
  }, [id]);

  async function fetchProduct() {
    try {
      const res = await fetch(`/api/products/${id}`);
      if (res.ok) {
        const data = await res.json();
        setProduct(data);
      } else {
        setError("Product not found");
      }
    } catch (err) {
      setError("Error fetching product");
    } finally {
      setLoading(false);
    }
  }

  async function onDelete() {
    if (!confirm("Are you sure you want to delete this product?")) return;

    setDeleting(true);
    setError("");

    try {
      const token = getToken();
      const res = await fetch(`/api/products/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.ok) {
        router.push("/products");
      } else {
        const data = await res.json();
        throw new Error(data.error || "Delete failed");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setDeleting(false);
    }
  }

  if (loading) return <div>Loading...</div>;
  if (!product) return <div>Product not found</div>;

  return (
    <div style={{ maxWidth: 800, margin: "24px auto", padding: 20 }}>
      <div style={{ display: "flex", gap: 20 }}>
        <img
          src={product.image_url || "/placeholder-image.jpg"}
          alt={product.name}
          style={{ width: 400, height: 400, objectFit: "cover", borderRadius: 8 }}
        />
        <div>
          <h1>{product.name}</h1>
          <p style={{ fontSize: "1.5em", fontWeight: "bold", color: "#0070f3" }}>
            ${product.price}
          </p>
          <p><strong>Category:</strong> {product.category}</p>
          <p><strong>Stock:</strong> {product.stock_quantity} units</p>
          <p><strong>Description:</strong></p>
          <p>{product.description}</p>
          <p><strong>Added by:</strong> {product.created_by_name}</p>

   

          {/* Add to Cart and Buy Now Buttons */}
          <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
            <button
              style={{
                padding: "10px 20px",
                backgroundColor: "#00aaff",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontSize: "16px",
                flex: 1,
              }}
            >
              Add to Cart
            </button>
            <button
              style={{
                padding: "10px 20px",
                backgroundColor: "#ff5722",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontSize: "16px",
                flex: 1,
              }}
            >
              Buy Now
            </button>
          </div>
                 <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
            <Link
              href="/products"
              style={{
                padding: "8px 16px",
                background: "#666",
                color: "white",
                textDecoration: "none",
                borderRadius: "4px",
              }}
            >
              Back to Products
            </Link>
            {isAdmin() && (
              <>
                <Link
                  href={`/products/${id}/edit`}
                  style={{
                    padding: "8px 16px",
                    background: "#ffaa00",
                    color: "white",
                    textDecoration: "none",
                    borderRadius: "4px",
                  }}
                >
                  Edit
                </Link>
                <button
                  onClick={onDelete}
                  disabled={deleting}
                  style={{
                    padding: "8px 16px",
                    background: "#ff4444",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                  }}
                >
                  {deleting ? "Deleting..." : "Delete"}
                </button>
              </>
            )}
          </div>

          {error && <div style={{ color: "crimson", marginTop: 12 }}>{error}</div>}
        </div>
      </div>
    </div>
  );
}
