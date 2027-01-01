
import { Link } from "react-router-dom";
import {
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  ArrowLeft,
  ShoppingBag
} from "lucide-react";

import { useCart } from "../context/CartContext";

function Cart() {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    cartTotal
  } = useCart();

  // EMPTY CART
  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <ShoppingBag
          size={70}
          className="mx-auto text-slate-300 mb-6"
        />

        <h1 className="text-3xl font-bold text-slate-800">
          Your Cart is Empty
        </h1>

        <p className="text-slate-500 mt-3">
          You haven't added any products to your cart yet.
        </p>

        <Link
          to="/shop"
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg mt-8 transition"
        >
          <ShoppingCart size={20} />
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

      {/* PAGE HEADER */}

      <div className="mb-10">
        <h1 className="text-3xl font-bold text-slate-800">
          Shopping Cart
        </h1>

        <p className="text-slate-500 mt-2">
          Review and manage your selected products.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

        {/* CART ITEMS */}

        <div className="lg:col-span-2 space-y-5">

          {cartItems.map((item) => (
            <div
              key={item._id}
              className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6 flex flex-col sm:flex-row gap-5"
            >

              {/* PRODUCT IMAGE */}

              <img
                src={item.image}
                alt={item.name}
                className="w-full sm:w-32 h-40 sm:h-32 object-cover rounded-lg"
              />

              {/* PRODUCT INFORMATION */}

              <div className="flex-1">

                <div className="flex justify-between gap-4">

                  <div>
                    <h2 className="text-lg font-semibold text-slate-800">
                      {item.name}
                    </h2>

                    <p className="text-sm text-slate-500 mt-1">
                      {item.category}
                    </p>

                    <p className="text-blue-600 font-bold mt-3">
                      KES {Number(item.price).toLocaleString("en-KE")}
                    </p>
                  </div>

                  <button
                    onClick={() => removeFromCart(item._id)}
                    className="text-red-500 hover:text-red-700 h-fit"
                    title="Remove product"
                  >
                    <Trash2 size={20} />
                  </button>

                </div>

                {/* QUANTITY */}

                <div className="flex items-center justify-between mt-5">

                  <div className="flex items-center border border-slate-200 rounded-lg">

                    <button
                      onClick={() =>
                        updateQuantity(item._id, item.quantity - 1)
                      }
                      disabled={item.quantity <= 1}
                      className="px-3 py-2 hover:bg-slate-100 disabled:opacity-40"
                    >
                      <Minus size={16} />
                    </button>

                    <span className="px-4 font-semibold">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() =>
                        updateQuantity(item._id, item.quantity + 1)
                      }
                      disabled={item.quantity >= item.stock}
                      className="px-3 py-2 hover:bg-slate-100 disabled:opacity-40"
                    >
                      <Plus size={16} />
                    </button>

                  </div>

                  <p className="font-bold text-slate-800">
                    KES{" "}
                    {(item.price * item.quantity).toLocaleString("en-KE")}
                  </p>

                </div>

              </div>
            </div>
          ))}

          {/* CONTINUE SHOPPING */}

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium mt-4"
          >
            <ArrowLeft size={18} />
            Continue Shopping
          </Link>

        </div>

        {/* ORDER SUMMARY */}

        <div className="bg-white border border-slate-200 rounded-xl p-6 h-fit">

          <h2 className="text-xl font-bold text-slate-800 mb-6">
            Order Summary
          </h2>

          <div className="flex justify-between text-slate-500 mb-4">
            <span>Items ({cartItems.reduce((total, item) => total + item.quantity, 0)})</span>
            <span>
              KES {cartTotal.toLocaleString("en-KE")}
            </span>
          </div>

          <div className="flex justify-between text-slate-500 mb-4">
            <span>Delivery</span>
            <span className="text-green-600 font-medium">
              Calculated at checkout
            </span>
          </div>

          <div className="border-t border-slate-200 pt-5 mt-5">

            <div className="flex justify-between text-lg font-bold text-slate-800">
              <span>Subtotal</span>

              <span>
                KES {cartTotal.toLocaleString("en-KE")}
              </span>
            </div>

          </div>

          <button
            disabled
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold mt-7 opacity-60 cursor-not-allowed"
          >
            Proceed to Checkout
          </button>

          <p className="text-xs text-slate-400 text-center mt-3">
            Checkout will be enabled in the next step.
          </p>

        </div>

      </div>
    </div>
  );
}

export default Cart;
