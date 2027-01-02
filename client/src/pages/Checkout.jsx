
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Lock, ShoppingBag } from "lucide-react";

import { useCart } from "../context/CartContext";

function Checkout() {
  const { cartItems, cartTotal } = useCart();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    paymentMethod: "cash"
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Your delivery details have been captured. Order submission will be connected next.");
  };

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
        <h1 className="text-3xl font-bold text-slate-800">
          Checkout
        </h1>

        <p className="text-slate-500 mt-2">
          Complete your delivery information below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

        {/* CHECKOUT FORM */}

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-6 sm:p-8"
        >
          <h2 className="text-xl font-bold text-slate-800 mb-6">
            Delivery Information
          </h2>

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

          {/* PAYMENT METHOD */}

          <div className="mt-10">
            <h2 className="text-xl font-bold text-slate-800 mb-5">
              Payment Method
            </h2>

            <div className="space-y-3">

              <label className="flex items-center gap-3 border border-slate-200 rounded-lg p-4 cursor-pointer hover:border-blue-500">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cash"
                  checked={formData.paymentMethod === "cash"}
                  onChange={handleChange}
                />

                <span className="font-medium text-slate-700">
                  Cash on Delivery
                </span>
              </label>

              <label className="flex items-center gap-3 border border-slate-200 rounded-lg p-4 cursor-pointer hover:border-blue-500">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="mobile_money"
                  checked={formData.paymentMethod === "mobile_money"}
                  onChange={handleChange}
                />

                <span className="font-medium text-slate-700">
                  Mobile Money
                </span>
              </label>

              <label className="flex items-center gap-3 border border-slate-200 rounded-lg p-4 cursor-pointer hover:border-blue-500">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="card"
                  checked={formData.paymentMethod === "card"}
                  onChange={handleChange}
                />

                <span className="font-medium text-slate-700">
                  Card Payment
                </span>
              </label>

            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-lg font-semibold mt-10 transition"
          >
            Continue to Place Order
          </button>

          <p className="text-xs text-slate-400 text-center mt-4">
            <Lock size={13} className="inline mr-1" />
            Your delivery information will be handled securely.
          </p>

        </form>

        {/* ORDER SUMMARY */}

        <div className="bg-white border border-slate-200 rounded-xl p-6 h-fit">

          <h2 className="text-xl font-bold text-slate-800 mb-6">
            Your Order
          </h2>

          <div className="space-y-4">

            {cartItems.map((item) => (
              <div
                key={item._id}
                className="flex items-center gap-3"
              >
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

              <span>
                KES {cartTotal.toLocaleString("en-KE")}
              </span>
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
