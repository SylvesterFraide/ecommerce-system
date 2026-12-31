import { Outlet } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function StoreLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Store Navigation */}
      <Navbar />

      {/* Customer Pages */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Store Footer */}
      <Footer />
    </div>
  );
}

export default StoreLayout;
