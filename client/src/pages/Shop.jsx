import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search, ShoppingBag, SlidersHorizontal } from "lucide-react";

function Shop() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // FETCH PRODUCTS AND CATEGORIES
  useEffect(() => {
    const fetchShopData = async () => {
      try {
        setLoading(true);
        setError("");

        const [productsResponse, categoriesResponse] = await Promise.all([
          fetch("http://localhost:5000/api/products"),
          fetch("http://localhost:5000/api/categories"),
        ]);

        if (!productsResponse.ok || !categoriesResponse.ok) {
          throw new Error("Failed to load shop data.");
        }

        const productsData = await productsResponse.json();
        const categoriesData = await categoriesResponse.json();

        const activeProducts = (productsData.products || []).filter(
          (product) => product.status === "active",
        );

        const activeCategories = (categoriesData.categories || []).filter(
          (category) => category.status === "active",
        );

        setProducts(activeProducts);
        setCategories(activeCategories);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchShopData();
  }, []);

  // FILTER PRODUCTS
  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.description?.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen">
      {/* PAGE HEADER */}

      <section className="bg-slate-900 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-blue-400 font-semibold text-sm">OUR COLLECTION</p>

          <h1 className="text-4xl font-bold text-white mt-3">
            Explore Our Products
          </h1>

          <p className="text-slate-300 mt-3">
            Find quality products at great prices.
          </p>
        </div>
      </section>

      {/* SHOP CONTENT */}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* SEARCH AND FILTER */}

        <div className="flex flex-col md:flex-row gap-4 justify-between mb-8">
          <div className="relative w-full md:max-w-md">
            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex items-center gap-3">
            <SlidersHorizontal size={20} className="text-slate-500" />

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="border border-slate-200 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="All">All Categories</option>

              {categories.map((category) => (
                <option key={category._id} value={category.name}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* PRODUCT COUNT */}

        <div className="flex justify-between items-center mb-6">
          <p className="text-slate-500 text-sm">
            Showing {filteredProducts.length} products
          </p>
        </div>

        {/* PRODUCTS */}

        {loading ? (
          <div className="text-center py-20 text-slate-500">
            Loading products...
          </div>
        ) : error ? (
          <div className="text-center py-20 text-red-600">{error}</div>
        ) : filteredProducts.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-100 p-12 text-center">
            <ShoppingBag size={45} className="mx-auto text-slate-400 mb-4" />

            <h2 className="text-xl font-semibold text-slate-800">
              No products found
            </h2>

            <p className="text-slate-500 mt-2">
              Try changing your search or category filter.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product._id}
                className="bg-white rounded-xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition"
              >
                {/* PRODUCT IMAGE */}

                <div className="h-56 bg-slate-100 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-105 transition duration-300"
                  />
                </div>

                {/* PRODUCT DETAILS */}

                <div className="p-5">
                  <p className="text-xs font-medium text-blue-600">
                    {product.category}
                  </p>

                  <h3 className="text-lg font-semibold text-slate-800 mt-2">
                    {product.name}
                  </h3>

                  <p className="text-sm text-slate-500 mt-2 line-clamp-2">
                    {product.description}
                  </p>

                  <div className="flex items-center justify-between mt-4">
                    <p className="text-lg font-bold text-slate-900">
                      KES {Number(product.price).toLocaleString("en-KE")}
                    </p>

                    <span
                      className={`text-xs font-medium ${
                        product.stock > 0 ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {product.stock > 0 ? "In Stock" : "Out of Stock"}
                    </span>
                  </div>

                  <Link
                    to={`/product/${product._id}`}
                    className="block text-center bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg mt-5 text-sm font-medium transition"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Shop;
