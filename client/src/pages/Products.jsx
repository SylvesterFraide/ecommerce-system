
import { useEffect, useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Package,
  RefreshCw,
} from "lucide-react";

const API_URL = "http://localhost:5000/api/products";
const CATEGORIES_URL = "http://localhost:5000/api/categories";

const emptyForm = {
  name: "",
  description: "",
  price: "",
  image: "",
  category: "",
  stock: "",
  status: "active",
};

function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const [loading, setLoading] = useState(true);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Get authentication headers
  const getHeaders = () => {
    const token = localStorage.getItem("token");

    return {
      ...(token && {
        Authorization: `Bearer ${token}`,
      }),
    };
  };

  // Fetch products from MongoDB
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL, {
        headers: getHeaders(),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch products");
      }

      setProducts(Array.isArray(data) ? data : data.products || []);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // Fetch categories from MongoDB
  const fetchCategories = async () => {
    try {
      setCategoriesLoading(true);

      const response = await fetch(CATEGORIES_URL, {
        headers: getHeaders(),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch categories");
      }

      setCategories(data.categories || []);
    } catch (err) {
      setError(err.message || "Failed to load categories");
    } finally {
      setCategoriesLoading(false);
    }
  };

  // Fetch products and categories when page loads
  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  // Handle text input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle image selection
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      setError("Please select a JPG, PNG or WEBP image.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image must be smaller than 5MB.");
      e.target.value = "";
      return;
    }

    setError("");
    setSelectedImage(file);

    setImagePreview(URL.createObjectURL(file));
  };

  // Open form for adding a product
  const openAddForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setSelectedImage(null);
    setImagePreview("");
    setError("");
    setShowForm(true);
  };

  // Open form for editing a product
  const openEditForm = (product) => {
    setEditingId(product._id);

    setForm({
      name: product.name || "",
      description: product.description || "",
      price: product.price ?? "",
      image: product.image || "",
      category: product.category || "",
      stock: product.stock ?? "",
      status: product.status || "active",
    });

    setSelectedImage(null);
    setImagePreview(product.image || "");
    setError("");
    setShowForm(true);
  };

  // Add or update product
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      const productData = new FormData();

      productData.append("name", form.name);
      productData.append("description", form.description);
      productData.append("price", Number(form.price));
      productData.append("category", form.category);
      productData.append("stock", Number(form.stock));
      productData.append("status", form.status);

      // Add image only when a new file is selected
      if (selectedImage) {
        productData.append("image", selectedImage);
      }

      const url = editingId
        ? `${API_URL}/${editingId}`
        : API_URL;

      const method = editingId ? "PATCH" : "POST";

      const response = await fetch(url, {
        method,
        headers: getHeaders(),
        body: productData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save product");
      }

      setShowForm(false);
      setEditingId(null);
      setForm(emptyForm);
      setSelectedImage(null);
      setImagePreview("");

      await fetchProducts();
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setSaving(false);
    }
  };

  // Delete product
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) return;

    try {
      setError("");

      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: getHeaders(),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete product");
      }

      await fetchProducts();
    } catch (err) {
      setError(err.message || "Something went wrong");
    }
  };

  // Search and filter products
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "all" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  // Combine saved categories with existing product category names
  const categoryNames = [
    ...new Set([
      ...categories.map((item) => item.name),
      ...products.map((product) => product.category),
    ]),
  ].filter(Boolean);

  // Get active categories for the product form
  const activeCategories = categories.filter(
    (item) => item.status === "active"
  );

  // Check whether the currently selected category exists
  const selectedCategoryExists = categories.some(
    (item) => item.name === form.category
  );

  return (
    <div className="space-y-6">
      {/* Page Header */}

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Products Management
          </h1>

          <p className="text-slate-500 mt-1">
            Add, edit and manage your store products.
          </p>
        </div>

        <button
          onClick={openAddForm}
          className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-lg"
        >
          <Plus size={20} />
          Add Product
        </button>
      </div>

      {/* Error Message */}

      {error && (
        <div className="bg-red-100 text-red-700 p-4 rounded-lg flex justify-between gap-3">
          <span>{error}</span>

          <button onClick={() => setError("")}>
            <X size={18} />
          </button>
        </div>
      )}

      {/* Search and Filters */}

      <div className="bg-white p-4 rounded-xl shadow-sm flex flex-col md:flex-row gap-4">
        <div className="flex items-center gap-2 border rounded-lg px-3 flex-1">
          <Search size={20} className="text-slate-400" />

          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full py-3 outline-none"
          />
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border rounded-lg px-4 py-3 outline-none"
        >
          <option value="all">All Categories</option>

          {categoryNames.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <button
          onClick={() => {
            fetchProducts();
            fetchCategories();
          }}
          className="flex items-center justify-center gap-2 border px-4 py-3 rounded-lg hover:bg-slate-50"
        >
          <RefreshCw size={18} />
          Refresh
        </button>
      </div>

      {/* Products Table */}

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="p-5 border-b flex justify-between">
          <h2 className="font-semibold text-slate-800">
            All Products ({filteredProducts.length})
          </h2>
        </div>

        {loading ? (
          <div className="p-10 text-center text-slate-500">
            Loading products...
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="p-10 text-center">
            <Package size={40} className="mx-auto text-slate-300" />
            <p className="mt-3 text-slate-500">No products found.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-slate-500 text-sm">
                <tr>
                  <th className="p-4">Product</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Stock</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredProducts.map((product) => (
                  <tr key={product._id} className="border-t text-sm">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={
                            product.image ||
                            "https://placehold.co/60x60?text=Product"
                          }
                          alt={product.name}
                          className="w-12 h-12 rounded-lg object-cover bg-slate-100"
                        />

                        <span className="font-medium text-slate-800">
                          {product.name}
                        </span>
                      </div>
                    </td>

                    <td className="p-4">{product.category}</td>

                    <td className="p-4 font-medium">
                      KES {Number(product.price).toLocaleString("en-KE")}
                    </td>

                    <td className="p-4">
                      <span
                        className={
                          product.stock <= 5
                            ? "text-red-600 font-semibold"
                            : "text-slate-700"
                        }
                      >
                        {product.stock}
                      </span>
                    </td>

                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs ${
                          product.status === "active"
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {product.status}
                      </span>
                    </td>

                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => openEditForm(product)}
                          className="text-blue-600 hover:text-blue-800"
                          title="Edit product"
                        >
                          <Pencil size={18} />
                        </button>

                        <button
                          onClick={() => handleDelete(product._id)}
                          className="text-red-600 hover:text-red-800"
                          title="Delete product"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add / Edit Product Form */}

      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-xl font-bold text-slate-800">
                {editingId ? "Edit Product" : "Add New Product"}
              </h2>

              <button onClick={() => setShowForm(false)}>
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              {/* Product Name */}

              <div>
                <label className="block text-sm font-medium mb-2">
                  Product Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-lg p-3 outline-green-500"
                  placeholder="Enter product name"
                />
              </div>

              {/* Description */}

              <div>
                <label className="block text-sm font-medium mb-2">
                  Description
                </label>

                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  required
                  rows="3"
                  className="w-full border rounded-lg p-3 outline-green-500"
                  placeholder="Describe your product"
                />
              </div>

              {/* Price and Stock */}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Price (KES)
                  </label>

                  <input
                    type="number"
                    name="price"
                    value={form.price}
                    onChange={handleChange}
                    min="0"
                    step="0.01"
                    required
                    className="w-full border rounded-lg p-3"
                    placeholder="2500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Stock Quantity
                  </label>

                  <input
                    type="number"
                    name="stock"
                    value={form.stock}
                    onChange={handleChange}
                    min="0"
                    step="1"
                    required
                    className="w-full border rounded-lg p-3"
                    placeholder="20"
                  />
                </div>
              </div>

              {/* Category Dropdown */}

              <div>
                <label className="block text-sm font-medium mb-2">
                  Category
                </label>

                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  required
                  disabled={categoriesLoading}
                  className="w-full border rounded-lg p-3"
                >
                  <option value="">
                    {categoriesLoading
                      ? "Loading categories..."
                      : "Select a category"}
                  </option>

                  {activeCategories.map((item) => (
                    <option key={item._id} value={item.name}>
                      {item.name}
                    </option>
                  ))}

                  {/* Preserve an existing category when editing */}
                  {editingId &&
                    form.category &&
                    !selectedCategoryExists && (
                      <option value={form.category}>
                        {form.category}
                      </option>
                    )}
                </select>

                {!categoriesLoading && activeCategories.length === 0 && (
                  <p className="text-sm text-red-500 mt-2">
                    No active categories available. Please create or activate
                    a category first.
                  </p>
                )}
              </div>

              {/* Image Upload */}

              <div>
                <label className="block text-sm font-medium mb-2">
                  Upload Product Image
                </label>

                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleImageChange}
                  required={!editingId && !form.image}
                  className="w-full border rounded-lg p-3"
                />

                <p className="text-xs text-slate-500 mt-2">
                  Supported formats: JPG, PNG and WEBP. Maximum size: 5MB.
                </p>

                {imagePreview && (
                  <div className="mt-4">
                    <p className="text-sm font-medium mb-2">
                      Image Preview
                    </p>

                    <img
                      src={imagePreview}
                      alt="Product preview"
                      className="w-32 h-32 rounded-lg object-cover border"
                    />
                  </div>
                )}
              </div>

              {/* Product Status */}

              <div>
                <label className="block text-sm font-medium mb-2">
                  Product Status
                </label>

                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className="w-full border rounded-lg p-3"
                >
                  <option value="active">Active</option>
                  <option value="draft">Draft</option>
                </select>
              </div>

              {/* Form Buttons */}

              <div className="flex justify-end gap-3 pt-4 border-t">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-5 py-3 border rounded-lg"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving || categoriesLoading}
                  className="px-5 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
                >
                  {saving
                    ? "Saving..."
                    : editingId
                      ? "Update Product"
                      : "Save Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Products;
