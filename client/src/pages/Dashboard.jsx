
import { useEffect, useState } from "react";
import {
  Package,
  ShoppingCart,
  Users,
  DollarSign,
  AlertTriangle,
  RefreshCw
} from "lucide-react";

const API_URL = "http://localhost:5000/api/dashboard";

function Dashboard() {
  const [dashboardData, setDashboardData] = useState({
    stats: {
      totalProducts: 0,
      totalOrders: 0,
      totalCustomers: 0,
      totalRevenue: 0
    },
    recentOrders: [],
    lowStockProducts: []
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // FETCH DASHBOARD DATA
  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      const response = await fetch(API_URL, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load dashboard");
      }

      setDashboardData(data);

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const stats = [
    {
      title: "Total Products",
      value: dashboardData.stats.totalProducts,
      icon: Package,
      color: "bg-blue-100 text-blue-600"
    },
    {
      title: "Total Orders",
      value: dashboardData.stats.totalOrders,
      icon: ShoppingCart,
      color: "bg-green-100 text-green-600"
    },
    {
      title: "Total Customers",
      value: dashboardData.stats.totalCustomers,
      icon: Users,
      color: "bg-purple-100 text-purple-600"
    },
    {
      title: "Total Revenue",
      value: `KES ${dashboardData.stats.totalRevenue.toLocaleString("en-KE")}`,
      icon: DollarSign,
      color: "bg-orange-100 text-orange-600"
    }
  ];

  const getStatusStyle = (status) => {
    const styles = {
      pending: "bg-yellow-100 text-yellow-700",
      processing: "bg-blue-100 text-blue-700",
      shipped: "bg-purple-100 text-purple-700",
      delivered: "bg-green-100 text-green-700",
      cancelled: "bg-red-100 text-red-700"
    };

    return styles[status?.toLowerCase()] || "bg-slate-100 text-slate-600";
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <p className="text-slate-500">Loading dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <p className="text-red-600 mb-4">{error}</p>

        <button
          onClick={fetchDashboardData}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          <RefreshCw size={16} />
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">

      {/* PAGE HEADER */}

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Dashboard Overview
          </h1>

          <p className="text-slate-500 mt-1">
            Here's what's happening in your store today.
          </p>
        </div>

        <button
          onClick={fetchDashboardData}
          className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-lg text-slate-600 hover:bg-slate-50"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {/* STATISTICS CARDS */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="bg-white p-6 rounded-xl shadow-sm border border-slate-100"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">
                    {stat.title}
                  </p>

                  <h2 className="text-2xl font-bold mt-2 text-slate-800">
                    {stat.value}
                  </h2>
                </div>

                <div className={`p-3 rounded-lg ${stat.color}`}>
                  <Icon size={25} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* RECENT ORDERS */}

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b">
          <h2 className="text-lg font-semibold text-slate-800">
            Recent Orders
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 text-sm">
              <tr>
                <th className="p-4">Order ID</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {dashboardData.recentOrders.length > 0 ? (
                dashboardData.recentOrders.map((order) => (
                  <tr key={order._id} className="border-t text-sm">
                    <td className="p-4 font-medium text-slate-700">
                      #{order._id.slice(-6).toUpperCase()}
                    </td>

                    <td className="p-4">
                      {order.customer?.name || "Unknown customer"}
                    </td>

                    <td className="p-4 font-medium">
                      KES {order.totalPrice.toLocaleString("en-KE")}
                    </td>

                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs capitalize ${getStatusStyle(order.orderStatus)}`}
                      >
                        {order.orderStatus}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="4"
                    className="p-6 text-center text-slate-500"
                  >
                    No orders available yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* LOW STOCK PRODUCTS */}

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b flex items-center gap-2">
          <AlertTriangle className="text-orange-500" size={20} />

          <h2 className="text-lg font-semibold text-slate-800">
            Low Stock Products
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 text-sm">
              <tr>
                <th className="p-4">Product</th>
                <th className="p-4">Category</th>
                <th className="p-4">Stock</th>
              </tr>
            </thead>

            <tbody>
              {dashboardData.lowStockProducts.length > 0 ? (
                dashboardData.lowStockProducts.map((product) => (
                  <tr key={product._id} className="border-t text-sm">
                    <td className="p-4 font-medium text-slate-700">
                      {product.name}
                    </td>

                    <td className="p-4 text-slate-500">
                      {product.category}
                    </td>

                    <td className="p-4">
                      <span className="px-3 py-1 rounded-full text-xs bg-orange-100 text-orange-700">
                        {product.stock} left
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="3"
                    className="p-6 text-center text-slate-500"
                  >
                    No low-stock products. Great job!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

export default Dashboard;
