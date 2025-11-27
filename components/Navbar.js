"use client";
import { useAuth } from "@/context/AuthContext"; // Import useAuth hook for user state

export function Navbar() {
  const { user, logout } = useAuth(); // Get user data and logout function from context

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
              <a href="/about" className="text-secondary hover:text-primary transition-colors font-medium">
                About
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Show user info and actions only if the user is logged in */}
            {user ? (
              <div className="flex items-center gap-4">
                {/* Display user welcome message */}
                <span className="text-sm text-muted hidden sm:block">Welcome, {user.name}</span>

                {/* Show Add Product button only for admin users */}
                {user.role === 'admin' && (
                  <a href="/products/new" className="btn-primary text-sm px-4 py-2">Add Product</a>
                )}

                {/* Logout button */}
                <button onClick={logout} className="btn-secondary text-sm px-4 py-2">Logout</button>
              </div>
            ) : (
              // No buttons shown for logged-out users - completely empty
              null
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}