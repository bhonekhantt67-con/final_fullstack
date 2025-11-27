import { AuthProvider } from "@/context/AuthContext";
import "./globals.css";

export const metadata = {
  title: "ElectroHome - Premium Home Appliances",
  description: "Your one-stop destination for quality home appliances",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <AuthProvider>
          <SimpleNavbar />
          <main className="min-h-screen bg-background">
            {children}
          </main>
          <SimpleFooter />
        </AuthProvider>
      </body>
    </html>
  );
}

function SimpleNavbar() {
  return (
    <nav className="navbar">
      <div className="container">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <a href="/" className="navbar-brand">🏠 ElectroHome</a>
            <div className="hidden md:flex gap-6">
              <a href="/products" className="text-secondary hover:text-primary transition-colors font-medium">
                Products
              </a>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a href="/login" className="btn-secondary text-sm">Login</a>
            <a href="/register" className="btn-primary text-sm">Register</a>
          </div>
        </div>
      </div>
    </nav>
  );
}

function SimpleFooter() {
  return (
    <footer className="bg-surface border-t border-border-light mt-16">
      <div className="container">
        <div className="py-8 text-center">
          <p className="text-muted text-sm">
            © 2025 ElectroHome. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}