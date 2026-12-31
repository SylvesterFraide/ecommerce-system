import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ShoppingBag,
  Truck,
  ShieldCheck,
  Headphones,
} from "lucide-react";

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // FETCH FEATURED PRODUCTS
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/products");

        const data = await response.json();

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const activeProducts = (data.products || []).filter(
          (product) => product.status === "active",
        );

        setProducts(activeProducts.slice(0, 4));
      } catch (error) {
        console.error(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const benefits = [
    {
      icon: Truck,
      title: "Fast Delivery",
      description: "Get your orders delivered conveniently.",
    },
    {
      icon: ShieldCheck,
      title: "Secure Shopping",
      description: "Shop with confidence and peace of mind.",
    },
    {
      icon: Headphones,
      title: "Customer Support",
      description: "We're here to help when you need us.",
    },
  ];

  return (
    <div>
      {/* HERO SECTION */}

      <section className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-2xl">
            <span className="inline-block bg-blue-600/20 text-blue-300 px-4 py-2 rounded-full text-sm font-medium mb-6">
              Welcome to ShopZone
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Discover Products
              <span className="text-blue-500"> You'll Love.</span>
            </h1>

            <p className="text-slate-300 mt-6 text-lg leading-8">
              Explore our collection of quality products at great prices. Find
              what you need and enjoy a convenient shopping experience.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold transition"
              >
                Shop Now
                <ArrowRight size={19} />
              </Link>

              <Link
                to="/categories"
                className="border border-slate-500 hover:bg-slate-800 px-6 py-3 rounded-lg font-semibold transition"
              >
                Explore Categories
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS SECTION */}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div
                key={benefit.title}
                className="flex items-start gap-4 bg-white p-6 rounded-xl shadow-sm border border-slate-100"
              >
                <div className="bg-blue-100 text-blue-600 p-3 rounded-lg">
                  <Icon size={25} />
                </div>

                <div>
                  <h3 className="font-semibold text-slate-800">
                    {benefit.title}
                  </h3>

                  <p className="text-sm text-slate-500 mt-2">
                    {benefit.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-blue-600 font-semibold text-sm">
              OUR COLLECTION
            </p>

            <h2 className="text-3xl font-bold text-slate-800 mt-2">
              Featured Products
            </h2>

            <p className="text-slate-500 mt-2">
              Explore some of our available products.
            </p>
          </div>

          <Link
            to="/shop"
            className="hidden sm:flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700"
          >
            View All
            <ArrowRight size={18} />
          </Link>
        </div>

        {loading ? (
          <p className="text-center py-12 text-slate-500">
            Loading products...
          </p>
        ) : products.length === 0 ? (
          <div className="bg-white rounded-xl p-10 text-center border border-slate-100">
            <ShoppingBag size={40} className="mx-auto text-slate-400 mb-4" />

            <h3 className="text-lg font-semibold text-slate-800">
              No products available yet
            </h3>

            <p className="text-slate-500 mt-2">
              Our products will appear here once they're added to the store.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <div
                key={product._id}
                className="bg-white rounded-xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition"
              >
                <div className="h-56 bg-slate-100 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-105 transition duration-300"
                  />
                </div>

                <div className="p-5">
                  <p className="text-xs text-blue-600 font-medium">
                    {product.category}
                  </p>

                  <h3 className="font-semibold text-slate-800 mt-2">
                    {product.name}
                  </h3>

                  <p className="text-lg font-bold text-slate-900 mt-3">
                    KES {Number(product.price).toLocaleString("en-KE")}
                  </p>

                  <Link
                    to={`/product/${product._id}`}
                    className="block text-center bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg mt-4 text-sm font-medium transition"
                  >
                    View Product
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="text-center mt-8 sm:hidden">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-blue-600 font-semibold"
          >
            View All Products
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* CALL TO ACTION */}

      <section className="bg-blue-600 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Ready to Start Shopping?
          </h2>

          <p className="text-blue-100 mt-4">
            Discover great products and find exactly what you need.
          </p>

          <Link
            to="/shop"
            className="inline-block bg-white text-blue-600 hover:bg-slate-100 px-7 py-3 rounded-lg font-semibold mt-7 transition"
          >
            Explore Our Store
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
