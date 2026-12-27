
function Products() {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Products
          </h1>
          <p className="text-slate-500 mt-1">
            Manage your store products.
          </p>
        </div>

        <button className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700">
          + Add Product
        </button>
      </div>

      <p className="mt-8 text-slate-500">
        Your product management table will be built in our next step.
      </p>
    </div>
  );
}

export default Products;
