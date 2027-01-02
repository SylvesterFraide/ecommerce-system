import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Lock, ShoppingBag, CheckCircle } from "lucide-react";

import { useCart } from "../context/CartContext";

function Checkout() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    paymentMethod: "cash",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [orderSuccess, setOrderSuccess] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user") || "null");

    if (!token || !user) {
      navigate("/customer-login");
      return;
    }

    if (user.role !== "customer") {
      setError("Please log in with a customer account to place an order.");
      return;
    }

    try {
      setLoading(true);

      const orderData = {
        orderItems: cartItems.map((item) => ({
          product: item._id,
          quantity: item.quantity,
        })),

        shippingAddress: {
          fullName: formData.fullName,
          phone: formData.phone,
          address: formData.address,
          city: formData.city,
        },

        paymentMethod: formData.paymentMethod,
      };

      const response = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(orderData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to place order.");
      }

      clearCart();
      setOrderSuccess(data.order);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (orderSuccess) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <CheckCircle size={70} className="mx-auto text-green-500 mb-6" />

        <h1 className="text-3xl font-bold text-slate-800">
          Order Placed Successfully!
        </h1>

        <p className="text-slate-500 mt-3">
          Thank you for shopping with ShopZone. Your order has been received.
        </p>

        <div className="bg-white border border-slate-200 rounded-xl p-6 mt-8 text-left">
          <p className="text-sm text-slate-500">Order Reference</p>

          <p className="font-bold text-slate-800 mt-1 break-all">
            {orderSuccess._id}
          </p>

          <div className="flex justify-between mt-5">
            <span className="text-slate-500">Total</span>
            <span className="font-bold text-slate-800">
              KES {Number(orderSuccess.totalPrice).toLocaleString("en-KE")}
            </span>
          </div>

          <div className="flex justify-between mt-3">
            <span className="text-slate-500">Payment Method</span>
            <span className="font-medium text-slate-800">
              {orderSuccess.paymentMethod}
            </span>
          </div>

          <div className="flex justify-between mt-3">
            <span className="text-slate-500">Order Status</span>
            <span className="font-medium text-blue-600">
              {orderSuccess.orderStatus}
            </span>
          </div>
        </div>

        <Link
          to="/shop"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-7 py-3 rounded-lg mt-8 font-semibold"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <ShoppingBag size={65} className="mx-auto text-slate-300 mb-6" />

        <h1 className="text-3xl font-bold text-slate-800">
          Your Cart is Empty
        </h1>

        <p className="text-slate-500 mt-3">
          Add some products before proceeding to checkout.
        </p>

        <Link
          to="/shop"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg mt-7"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-slate-800">Checkout</h1>

        <p className="text-slate-500 mt-2">
          Complete your delivery information below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-6 sm:p-8"
        >
          <h2 className="text-xl font-bold text-slate-800 mb-6">
            Delivery Information
          </h2>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-lg mb-6 text-sm">
              {error}
            </div>
          )}

          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Full Name
              </label>

              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
                placeholder="Enter your full name"
                className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Phone Number
              </label>

              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder="e.g. 0712345678"
                className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Delivery Address
              </label>

              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                placeholder="Enter your street, building or estate"
                className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                City
              </label>

              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                required
                placeholder="Enter your city"
                className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="mt-10">
            <h2 className="text-xl font-bold text-slate-800 mb-5">
              Payment Method
            </h2>

            <div className="space-y-3">
              {[
                { value: "cash", label: "Cash on Delivery" },
                { value: "mobile_money", label: "Mobile Money" },
                { value: "card", label: "Card Payment" },
              ].map((method) => (
                <label
                  key={method.value}
                  className="flex items-center gap-3 border border-slate-200 rounded-lg p-4 cursor-pointer hover:border-blue-500"
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={method.value}
                    checked={formData.paymentMethod === method.value}
                    onChange={handleChange}
                  />

                  <span className="font-medium text-slate-700">
                    {method.label}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-4 rounded-lg font-semibold mt-10 transition"
          >
            {loading ? "Placing Order..." : "Place Order"}
          </button>

          <p className="text-xs text-slate-400 text-center mt-4">
            <Lock size={13} className="inline mr-1" />
            Your delivery information will be handled securely.
          </p>
        </form>

        <div className="bg-white border border-slate-200 rounded-xl p-6 h-fit">
          <h2 className="text-xl font-bold text-slate-800 mb-6">Your Order</h2>

          <div className="space-y-4">
            {cartItems.map((item) => (
              <div key={item._id} className="flex items-center gap-3">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 object-cover rounded-lg"
                />

                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-slate-800">
                    {item.name}
                  </h3>

                  <p className="text-xs text-slate-500 mt-1">
                    Quantity: {item.quantity}
                  </p>
                </div>

                <p className="text-sm font-semibold text-slate-800">
                  KES {(item.price * item.quantity).toLocaleString("en-KE")}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t border-slate-200 mt-6 pt-5">
            <div className="flex justify-between font-bold text-lg text-slate-800">
              <span>Total</span>

              <span>KES {cartTotal.toLocaleString("en-KE")}</span>
            </div>
          </div>

          <Link
            to="/cart"
            className="flex items-center justify-center gap-2 text-blue-600 hover:text-blue-800 mt-6 text-sm font-medium"
          >
            <ArrowLeft size={17} />
            Back to Cart
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
