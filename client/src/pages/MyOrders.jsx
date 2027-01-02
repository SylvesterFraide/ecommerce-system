import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Package, ShoppingBag, ArrowLeft } from "lucide-react";

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem("token");
        const user = JSON.parse(localStorage.getItem("user") || "null");

        if (!token || !user || user.role !== "customer") {
          setError(
            "Please log in with your customer account to view your orders.",
          );
          setLoading(false);
          return;
        }

        const response = await fetch(
          "http://localhost:5000/api/orders/my-orders",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load orders.");
        }

        setOrders(data.orders || []);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const getStatusStyle = (status) => {
    const styles = {
      pending: "bg-yellow-100 text-yellow-700",
      processing: "bg-blue-100 text-blue-700",
      shipped: "bg-purple-100 text-purple-700",
      delivered: "bg-green-100 text-green-700",
      cancelled: "bg-red-100 text-red-700",
    };

    return styles[status] || "bg-slate-100 text-slate-700";
  };

  if (loading) {
    return (
      <div className="text-center py-24 text-slate-500">
        Loading your orders...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">My Orders</h1>

        <p className="text-slate-500 mt-2">
          View and track your ShopZone purchases.
        </p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-lg mb-6">
          {error}
          <div className="mt-3">
            <Link to="/customer-login" className="font-semibold underline">
              Customer Login
            </Link>
          </div>
        </div>
      )}

      {!error && orders.length === 0 && (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
          <ShoppingBag size={60} className="mx-auto text-slate-300 mb-5" />

          <h2 className="text-xl font-bold text-slate-800">No Orders Yet</h2>

          <p className="text-slate-500 mt-2">
            Your purchases will appear here.
          </p>

          <Link
            to="/shop"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg mt-6"
          >
            Start Shopping
          </Link>
        </div>
      )}

      <div className="space-y-6">
        {orders.map((order) => (
          <div
            key={order._id}
            className="bg-white border border-slate-200 rounded-xl p-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-100 pb-5">
              <div>
                <p className="text-sm text-slate-500">Order Reference</p>

                <h2 className="font-bold text-slate-800 break-all">
                  #{order._id}
                </h2>

                <p className="text-xs text-slate-400 mt-1">
                  {new Date(order.createdAt).toLocaleDateString("en-KE")}
                </p>
              </div>

              <span
                className={`px-4 py-2 rounded-full text-sm font-semibold w-fit capitalize ${getStatusStyle(order.orderStatus)}`}
              >
                {order.orderStatus}
              </span>
            </div>

            <div className="space-y-4 py-5">
              {order.orderItems.map((item, index) => (
                <div
                  key={item.product || index}
                  className="flex items-center gap-4"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-lg"
                  />

                  <div className="flex-1">
                    <h3 className="font-semibold text-slate-800">
                      {item.name}
                    </h3>

                    <p className="text-sm text-slate-500 mt-1">
                      Quantity: {item.quantity}
                    </p>
                  </div>

                  <p className="font-semibold text-slate-800">
                    KES {(item.price * item.quantity).toLocaleString("en-KE")}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-100 pt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <p className="text-sm text-slate-500">
                  Payment: {order.paymentMethod.replace("_", " ")}
                </p>

                <p className="text-sm text-slate-500 mt-1">
                  Payment Status:{" "}
                  <span className="font-medium capitalize">
                    {order.paymentStatus}
                  </span>
                </p>
              </div>

              <div className="text-lg font-bold text-slate-800">
                Total: KES {order.totalPrice.toLocaleString("en-KE")}
              </div>
            </div>
          </div>
        ))}
      </div>

      <Link
        to="/shop"
        className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 mt-8 font-medium"
      >
        <ArrowLeft size={18} />
        Continue Shopping
      </Link>
    </div>
  );
}

export default MyOrders;
