"use client";
import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { user, logout, isAdmin } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push("/login");
      return;
    }
    fetchProducts();
  }, [user, router]);

  async function fetchProducts() {
    try {
      setError("");
      const res = await fetch("/api/products");

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const text = await res.text();
      const data = text ? JSON.parse(text) : [];

      setProducts(data);
    } catch (error) {
      console.error("Error fetching products:", error);
      setError("Failed to load products");
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }

  async function deleteProduct(id) {
    if (!confirm("Are you sure you want to delete this product?")) return;

    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`/api/products/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.ok) {
        fetchProducts();
      } else {
        const data = await res.json();
        alert(data.error || "Failed to delete product");
      }
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  }

  if (loading) {
    return (
      <div className="container py-12">
        <div className="flex justify-center items-center py-12">
          <div className="text-muted">Loading products...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div className="text-center md:text-left">
          <h1 className="text-4xl font-bold text-primary mb-2">Home Appliances</h1>
          <p className="text-muted text-lg">Discover our premium collection of home appliances</p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="text-center sm:text-right">
            <p className="text-sm text-muted">Welcome back</p>
            <p className="font-semibold">
              {user?.name}
              <span className="badge badge-primary ml-2">{user?.role}</span>
            </p>
          </div>

          <div className="flex gap-2">
            {isAdmin() && (
              <Link href="/products/new" className="btn-primary">
                + Add Product
              </Link>
            )}
            <button onClick={logout} className="btn-secondary">
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
          <div className="text-red-800 font-medium">{error}</div>
        </div>
      )}

      {/* Products Grid - 4 per row on larger screens */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
        {products.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <div className="text-muted text-lg mb-4">No products found</div>
            {isAdmin() && (
              <Link href="/products/new" className="btn-primary">
                Add Your First Product
              </Link>
            )}
          </div>
        ) : (
          products.map((product) => (
            <div key={product.id} className="card flex flex-col h-full">
              <div className="p-4 flex flex-col flex-1">
                {/* Product Image */}
                <div className="mb-4 flex-shrink-0 w-full aspect-square">
                  <img 
                    src={product.image_url || "/placeholder-image.jpg"} 
                    alt={product.name}
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>

                {/* Product Info */}
                <div className="mb-4 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-semibold line-clamp-2 flex-1 mr-2">{product.name}</h3>
                    <span className="badge badge-gray text-xs whitespace-nowrap flex-shrink-0">
                      {product.category}
                    </span>
                  </div>
                  <p className="text-muted text-sm line-clamp-3 mb-4 flex-1">
                    {product.description}
                  </p>
                  <div className="flex justify-between items-center mt-auto">
                    <div className="text-xl font-bold text-primary">
                      ${product.price}
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-muted">Stock</div>
                      <div className={`text-sm font-medium ${ 
                        product.stock_quantity > 10 ? 'text-green-600' : 
                        product.stock_quantity > 0 ? 'text-orange-600' : 'text-red-600'
                      }`}>
                        {product.stock_quantity} units
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col gap-2 pt-4 border-t border-gray-200 mt-auto">
                  <Link 
                    href={`/products/${product.id}`} 
                    className="btn-secondary w-full text-center text-sm py-2"
                  >
                    View Details
                  </Link>
                  {isAdmin() && (
                    <div className="flex gap-2">
                      <Link 
                        href={`/products/${product.id}/edit`} 
                        className="btn-warning text-sm px-3 py-2 flex-1 text-center"
                      >
                        Edit
                      </Link>
                      <button 
                        onClick={() => deleteProduct(product.id)}
                        className="btn-danger text-sm px-3 py-2 flex-1"
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}