
import { Link } from "react-router-dom";
import {
  Facebook,
  Instagram,
  Twitter,
  Mail,
  Phone,
  MapPin
} from "lucide-react";

function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-16">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* BRAND */}

          <div>
            <h2 className="text-2xl font-bold text-white mb-4">
              Shop<span className="text-blue-500">Zone</span>
            </h2>

            <p className="text-sm leading-6 text-slate-400">
              Your trusted destination for quality products at great prices.
              Enjoy a simple and convenient shopping experience.
            </p>

            <div className="flex gap-4 mt-5">
              <a href="#" aria-label="Facebook" className="hover:text-blue-400">
                <Facebook size={20} />
              </a>

              <a href="#" aria-label="Instagram" className="hover:text-blue-400">
                <Instagram size={20} />
              </a>

              <a href="#" aria-label="Twitter" className="hover:text-blue-400">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* QUICK LINKS */}

          <div>
            <h3 className="text-white font-semibold mb-4">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm">
              <li><Link to="/" className="hover:text-white">Home</Link></li>
              <li><Link to="/shop" className="hover:text-white">Shop</Link></li>
              <li><Link to="/categories" className="hover:text-white">Categories</Link></li>
              <li><Link to="/about" className="hover:text-white">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-white">Contact Us</Link></li>
            </ul>
          </div>

          {/* CUSTOMER SERVICE */}

          <div>
            <h3 className="text-white font-semibold mb-4">
              Customer Service
            </h3>

            <ul className="space-y-3 text-sm">
              <li><Link to="/account" className="hover:text-white">My Account</Link></li>
              <li><Link to="/cart" className="hover:text-white">Shopping Cart</Link></li>
              <li><Link to="/orders" className="hover:text-white">My Orders</Link></li>
              <li><Link to="/contact" className="hover:text-white">Help & Support</Link></li>
            </ul>
          </div>

          {/* CONTACT */}

          <div>
            <h3 className="text-white font-semibold mb-4">
              Contact Information
            </h3>

            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-blue-400" />
                support@shopzone.com
              </li>

              <li className="flex items-center gap-3">
                <Phone size={18} className="text-blue-400" />
                +254 700 000 000
              </li>

              <li className="flex items-center gap-3">
                <MapPin size={18} className="text-blue-400" />
                Nairobi, Kenya
              </li>
            </ul>
          </div>

        </div>

        {/* COPYRIGHT */}

        <div className="border-t border-slate-700 mt-10 pt-6 text-center text-sm text-slate-400">
          © {new Date().getFullYear()} ShopZone. All rights reserved.
        </div>

      </div>
    </footer>
  );
}

export default Footer;
