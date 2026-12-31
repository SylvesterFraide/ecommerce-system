import { useEffect, useState } from "react";

const ORDERS_URL = "http://localhost:5000/api/orders";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const token = localStorage.getItem("token");

  // FETCH ORDERS
  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(ORDERS_URL, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch orders");
      }

      setOrders(data.orders || []);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // UPDATE ORDER STATUS
  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      const response = await fetch(`${ORDERS_URL}/${orderId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          orderStatus: newStatus,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update order");
      }

      setOrders((prevOrders) =>
        prevOrders.map((order) => (order._id === orderId ? data.order : order)),
      );
    } catch (error) {
      alert(error.message);
    }
  };

  // DELETE ORDER
  const deleteOrder = async (orderId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this order?",
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(`${ORDERS_URL}/${orderId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete order");
      }

      setOrders((prevOrders) =>
        prevOrders.filter((order) => order._id !== orderId),
      );
    } catch (error) {
      alert(error.message);
    }
  };

  // FORMAT PRICE
  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-KE", {
      style: "currency",
      currency: "KES",
    }).format(price || 0);
  };

  // FILTER ORDERS
  const filteredOrders = orders.filter((order) => {
    const customerName = order.customer?.name || "";
    const orderId = order._id || "";

    return (
      customerName.toLowerCase().includes(search.toLowerCase()) ||
      orderId.toLowerCase().includes(search.toLowerCase())
    );
  });

  // STATUS COLORS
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

  return (
    <div className="space-y-6">
      {/* PAGE HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Orders Management
          </h1>

          <p className="text-slate-500 mt-1">
            View and manage customer orders.
          </p>
        </div>

        <button
          onClick={fetchOrders}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg"
        >
          Refresh Orders
        </button>
      </div>

      {/* ORDER SUMMARY */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl shadow-sm">
          <p className="text-sm text-slate-500">Total Orders</p>
          <h2 className="text-2xl font-bold text-slate-800 mt-2">
            {orders.length}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm">
          <p className="text-sm text-slate-500">Pending Orders</p>
          <h2 className="text-2xl font-bold text-yellow-600 mt-2">
            {orders.filter((order) => order.orderStatus === "pending").length}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm">
          <p className="text-sm text-slate-500">Processing Orders</p>
          <h2 className="text-2xl font-bold text-blue-600 mt-2">
            {
              orders.filter((order) => order.orderStatus === "processing")
                .length
            }
          </h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm">
          <p className="text-sm text-slate-500">Delivered Orders</p>
          <h2 className="text-2xl font-bold text-green-600 mt-2">
            {orders.filter((order) => order.orderStatus === "delivered").length}
          </h2>
        </div>
      </div>

      {/* SEARCH */}
      <div className="bg-white p-4 rounded-xl shadow-sm">
        <input
          type="text"
          placeholder="Search by customer name or order ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border border-slate-200 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* ORDERS TABLE */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-100">
          <h2 className="font-semibold text-slate-800">All Orders</h2>
        </div>

        {loading ? (
          <div className="p-10 text-center text-slate-500">
            Loading orders...
          </div>
        ) : error ? (
          <div className="p-10 text-center text-red-500">
            {error}
            <button
              onClick={fetchOrders}
              className="block mx-auto mt-3 text-blue-600 underline"
            >
              Try again
            </button>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="p-10 text-center text-slate-500">
            No orders found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-slate-500 text-sm">
                <tr>
                  <th className="px-5 py-4">Order ID</th>
                  <th className="px-5 py-4">Customer</th>
                  <th className="px-5 py-4">Date</th>
                  <th className="px-5 py-4">Items</th>
                  <th className="px-5 py-4">Total</th>
                  <th className="px-5 py-4">Payment</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredOrders.map((order) => (
                  <tr key={order._id} className="hover:bg-slate-50">
                    <td className="px-5 py-4 text-sm font-medium text-slate-700">
                      #{order._id.slice(-6).toUpperCase()}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-700">
                      {order.customer?.name || "Unknown customer"}
                      <p className="text-xs text-slate-400">
                        {order.customer?.email || ""}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-500">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {order.orderItems?.length || 0}
                    </td>

                    <td className="px-5 py-4 text-sm font-semibold text-slate-800">
                      {formatPrice(order.totalPrice)}
                    </td>

                    <td className="px-5 py-4 text-sm">
                      <span className="capitalize">{order.paymentStatus}</span>
                    </td>

                    <td className="px-5 py-4">
                      <select
                        value={order.orderStatus}
                        onChange={(e) =>
                          updateOrderStatus(order._id, e.target.value)
                        }
                        className={`px-3 py-2 rounded-lg text-xs font-semibold outline-none ${getStatusStyle(order.orderStatus)}`}
                      >
                        <option value="pending">Pending</option>
                        <option value="processing">Processing</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>

                    <td className="px-5 py-4">
                      <button
                        onClick={() => deleteOrder(order._id)}
                        className="text-red-600 hover:text-red-800 text-sm font-medium"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Orders;
