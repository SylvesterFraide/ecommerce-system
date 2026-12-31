
import { Link, NavLink } from "react-router-dom";
import { ShoppingCart, Search, Menu, X } from "lucide-react";
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "Categories", path: "/categories" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" }
  ];

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex items-center justify-between h-20">

          {/* LOGO */}

          <Link to="/" className="text-2xl font-bold text-blue-600">
            Shop<span className="text-slate-800">Zone</span>
          </Link>

          {/* DESKTOP NAVIGATION */}

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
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

          {/* ACTION BUTTONS */}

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
              aria-label="Shopping cart"
            >
              <ShoppingCart size={22} />
            </Link>

            <Link
              to="/login"
              className="hidden sm:block bg-blue-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-blue-700"
            >
              Login
            </Link>

            {/* MOBILE MENU BUTTON */}

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden text-slate-700"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={25} /> : <Menu size={25} />}
            </button>

          </div>
        </div>

        {/* MOBILE NAVIGATION */}

        {menuOpen && (
          <div className="md:hidden border-t border-slate-100 py-4 space-y-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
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

            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="block text-blue-600 font-medium text-sm"
            >
              Login
            </Link>
          </div>
        )}

      </div>
    </nav>
  );
}

export default Navbar;
