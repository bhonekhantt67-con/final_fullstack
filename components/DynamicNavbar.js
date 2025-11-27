"use client";
import { useAuth } from "@/context/AuthContext";

export function DynamicNavbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="container">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <a href="/" className="navbar-brand text-2xl">🏠 ElectroHome</a>
            <div className="hidden md:flex gap-6">
              <a href="/products" className="text-secondary hover:text-primary transition-colors font-medium">
                Products
              </a>
            </div>
          </div>
          <div className="flex items-center gap-4">
            {!user ? (
              <div className="flex gap-4">
                <a href="/login" className="btn-secondary text-sm">Login</a>
                <a href="/register" className="btn-primary text-sm">Register</a>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <span className="text-sm text-muted">Welcome, {user.name}</span>
                {user.role === 'admin' && (
                  <a href="/products/new" className="btn-primary text-sm">Add Product</a>
                )}
                <button onClick={logout} className="btn-secondary text-sm">Logout</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}