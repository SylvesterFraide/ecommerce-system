
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  ShoppingCart,
  Search,
  Menu,
  X,
  LogOut
} from "lucide-react";

import { useCart } from "../context/CartContext";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const { cartCount } = useCart();

  const user = (() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || null;
    } catch {
      return null;
    }
  })();

  const isCustomer = user?.role === "customer";
  const isAdmin = user?.role === "admin";
  const isLoggedIn = isCustomer || isAdmin;

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setMenuOpen(false);
    navigate("/");
    window.location.reload();
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "Categories", path: "/categories" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          <Link to="/" className="text-2xl font-bold text-blue-600">
            ShopZone
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `text-sm font-medium transition ${
                    isActive
                      ? "text-blue-600"
                      : "text-slate-600 hover:text-blue-600"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-5">

            <button
              className="text-slate-600 hover:text-blue-600"
              aria-label="Search"
            >
              <Search size={21} />
            </button>

            <Link
              to="/cart"
              className="relative text-slate-600 hover:text-blue-600"
              aria-label={`Shopping cart with ${cartCount} items`}
            >
              <ShoppingCart size={23} />

              {cartCount > 0 && (
                <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </Link>

            {isCustomer && (
              <Link
                to="/my-orders"
                className="hidden sm:block text-sm font-medium text-blue-600 hover:text-blue-700"
              >
                My Orders
              </Link>
            )}

            {isAdmin && (
              <Link
                to="/admin"
                className="hidden sm:block text-sm font-medium text-blue-600 hover:text-blue-700"
              >
                Admin Dashboard
              </Link>
            )}

            {isLoggedIn ? (
              <button
                onClick={handleLogout}
                className="hidden sm:flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
              >
                <LogOut size={16} />
                Logout
              </button>
            ) : (
              <div className="hidden sm:flex items-center gap-3">
                <Link
                  to="/customer-login"
                  className="text-sm font-medium text-slate-600 hover:text-blue-600"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg text-sm font-medium transition"
                >
                  Register
                </Link>
              </div>
            )}

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden text-slate-700"
              aria-label="Toggle navigation menu"
            >
              {menuOpen ? <X size={25} /> : <Menu size={25} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-slate-100 py-4 space-y-4">

            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `block text-sm font-medium ${
                    isActive
                      ? "text-blue-600"
                      : "text-slate-600 hover:text-blue-600"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            {isCustomer && (
              <Link
                to="/my-orders"
                onClick={() => setMenuOpen(false)}
                className="block text-sm font-medium text-blue-600"
              >
                My Orders
              </Link>
            )}

            {isAdmin && (
              <Link
                to="/admin"
                onClick={() => setMenuOpen(false)}
                className="block text-sm font-medium text-blue-600"
              >
                Admin Dashboard
              </Link>
            )}

            {isLoggedIn ? (
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 text-sm font-medium text-red-600"
              >
                <LogOut size={16} />
                Logout
              </button>
            ) : (
              <>
                <Link
                  to="/customer-login"
                  onClick={() => setMenuOpen(false)}
                  className="block text-sm font-medium text-slate-600"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  onClick={() => setMenuOpen(false)}
                  className="block text-sm font-medium text-slate-600"
                >
                  Register
                </Link>
              </>
            )}

            <Link
              to="/cart"
              onClick={() => setMenuOpen(false)}
              className="block text-sm font-medium text-slate-600"
            >
              Shopping Cart ({cartCount})
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
