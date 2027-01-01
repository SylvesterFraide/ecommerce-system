
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ShoppingCart,
  ArrowLeft,
  Package,
  ShieldCheck,
  Truck,
  CheckCircle
} from "lucide-react";

import { useCart } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();

  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [addedMessage, setAddedMessage] = useState(false);

  // FETCH PRODUCT DETAILS
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `http://localhost:5000/api/products/${id}`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load product.");
        }

        const fetchedProduct = data.product;

        if (!fetchedProduct || fetchedProduct.status !== "active") {
          throw new Error("This product is not available.");
        }

        setProduct(fetchedProduct);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  // ADD PRODUCT TO CART
  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAddedMessage(true);

    setTimeout(() => {
      setAddedMessage(false);
    }, 2500);
  };

  if (loading) {
    return (
      <div className="text-center py-24 text-slate-500">
        Loading product details...
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-slate-800">
          Product Not Found
        </h2>

        <p className="text-slate-500 mt-3">
          {error || "The requested product could not be found."}
        </p>

        <Link
          to="/shop"
          className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg mt-6 hover:bg-blue-700"
        >
          <ArrowLeft size={18} />
          Back to Shop
        </Link>
      </div>
    );
  }

  const isInStock = product.stock > 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

      <Link
        to="/shop"
        className="inline-flex items-center gap-2 text-slate-500 hover:text-blue-600 mb-8"
      >
        <ArrowLeft size={18} />
        Back to Shop
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

        <div className="bg-white rounded-xl overflow-hidden border border-slate-100">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-[350px] sm:h-[500px] object-cover"
          />
        </div>

        <div className="flex flex-col justify-center">

          <p className="text-blue-600 font-semibold text-sm uppercase">
            {product.category}
          </p>

          <h1 className="text-3xl sm:text-4xl font-bold text-slate-800 mt-3">
            {product.name}
          </h1>

          <p className="text-3xl font-bold text-slate-900 mt-6">
            KES {Number(product.price).toLocaleString("en-KE")}
          </p>

          <div className="mt-6 border-y border-slate-200 py-5">
            <h3 className="font-semibold text-slate-800 mb-2">
              Product Description
            </h3>

            <p className="text-slate-500 leading-7">
              {product.description}
            </p>
          </div>

          <div className="mt-6">
            <span
              className={`text-sm font-semibold ${
                isInStock ? "text-green-600" : "text-red-600"
              }`}
            >
              {isInStock
                ? `${product.stock} items available`
                : "Currently out of stock"}
            </span>
          </div>

          {isInStock && (
            <div className="mt-6">
              <label className="block text-sm font-medium text-slate-700 mb-3">
                Quantity
              </label>

              <div className="flex items-center border border-slate-200 rounded-lg w-fit">
                <button
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                  className="px-4 py-2 text-lg hover:bg-slate-100"
                  disabled={quantity <= 1}
                >
                  -
                </button>

                <span className="px-5 font-semibold">
                  {quantity}
                </span>

                <button
                  onClick={() =>
                    setQuantity((prev) => Math.min(product.stock, prev + 1))
                  }
                  className="px-4 py-2 text-lg hover:bg-slate-100"
                  disabled={quantity >= product.stock}
                >
                  +
                </button>
              </div>
            </div>
          )}

          <button
            onClick={handleAddToCart}
            disabled={!isInStock}
            className="flex items-center justify-center gap-3 w-full sm:w-fit bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 text-white px-8 py-4 rounded-lg font-semibold mt-8 transition"
          >
            <ShoppingCart size={20} />
            {isInStock ? "Add to Cart" : "Out of Stock"}
          </button>

          {addedMessage && (
            <div className="flex items-center gap-2 text-green-600 mt-4">
              <CheckCircle size={20} />
              Product added to cart successfully!
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-10 border-t border-slate-200 pt-6">

            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Truck size={20} className="text-blue-600" />
              Delivery
            </div>

            <div className="flex items-center gap-2 text-sm text-slate-500">
              <ShieldCheck size={20} className="text-blue-600" />
              Secure Shopping
            </div>

            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Package size={20} className="text-blue-600" />
              Quality Products
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
