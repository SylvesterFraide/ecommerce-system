
import { useEffect, useState } from "react";

const CUSTOMERS_URL = "http://localhost:5000/api/customers";

function Customers() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  const token = localStorage.getItem("token");

  // FETCH CUSTOMERS
  const fetchCustomers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(CUSTOMERS_URL, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch customers");
      }

      setCustomers(data.customers || []);

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  // DELETE CUSTOMER
  const deleteCustomer = async (customerId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this customer?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `${CUSTOMERS_URL}/${customerId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete customer");
      }

      setCustomers((prevCustomers) =>
        prevCustomers.filter(
          (customer) => customer._id !== customerId
        )
      );

      if (selectedCustomer?._id === customerId) {
        setSelectedCustomer(null);
      }

    } catch (error) {
      alert(error.message);
    }
  };

  // FILTER CUSTOMERS
  const filteredCustomers = customers.filter((customer) => {
    const name = customer.name || "";
    const email = customer.email || "";

    return (
      name.toLowerCase().includes(search.toLowerCase()) ||
      email.toLowerCase().includes(search.toLowerCase())
    );
  });

  // FORMAT DATE
  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-KE", {
      year: "numeric",
      month: "short",
      day: "numeric"
    });
  };

  return (
    <div className="space-y-6">

      {/* PAGE HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Customers Management
          </h1>

          <p className="text-slate-500 mt-1">
            View and manage registered customers.
          </p>
        </div>

        <button
          onClick={fetchCustomers}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-5 py-2.5 rounded-lg"
        >
          {loading ? "Refreshing..." : "Refresh Customers"}
        </button>
      </div>

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

        <div className="bg-white p-5 rounded-xl shadow-sm">
          <p className="text-sm text-slate-500">
            Total Customers
          </p>

          <h2 className="text-2xl font-bold text-slate-800 mt-2">
            {customers.length}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm">
          <p className="text-sm text-slate-500">
            Customers With Orders
          </p>

          <h2 className="text-2xl font-bold text-blue-600 mt-2">
            {customers.filter(
              (customer) => customer.orderCount > 0
            ).length}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm">
          <p className="text-sm text-slate-500">
            Customers Without Orders
          </p>

          <h2 className="text-2xl font-bold text-orange-600 mt-2">
            {customers.filter(
              (customer) => customer.orderCount === 0
            ).length}
          </h2>
        </div>

      </div>

      {/* SEARCH */}
      <div className="bg-white p-4 rounded-xl shadow-sm">
        <input
          type="text"
          placeholder="Search customers by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border border-slate-200 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* CUSTOMERS TABLE */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">

        <div className="p-5 border-b border-slate-100">
          <h2 className="font-semibold text-slate-800">
            All Customers
          </h2>
        </div>

        {loading ? (
          <div className="p-10 text-center text-slate-500">
            Loading customers...
          </div>
        ) : error ? (
          <div className="p-10 text-center text-red-500">
            {error}

            <button
              onClick={fetchCustomers}
              className="block mx-auto mt-3 text-blue-600 underline"
            >
              Try again
            </button>
          </div>
        ) : filteredCustomers.length === 0 ? (
          <div className="p-10 text-center text-slate-500">
            No customers found.
          </div>
        ) : (
          <div className="overflow-x-auto">

            <table className="w-full text-left">

              <thead className="bg-slate-50 text-slate-500 text-sm">
                <tr>
                  <th className="px-5 py-4">Customer</th>
                  <th className="px-5 py-4">Email</th>
                  <th className="px-5 py-4">Orders</th>
                  <th className="px-5 py-4">Joined</th>
                  <th className="px-5 py-4">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">

                {filteredCustomers.map((customer) => (
                  <tr
                    key={customer._id}
                    className="hover:bg-slate-50"
                  >

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">

                        <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                          {customer.name?.charAt(0).toUpperCase() || "C"}
                        </div>

                        <span className="text-sm font-medium text-slate-800">
                          {customer.name}
                        </span>

                      </div>
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-500">
                      {customer.email}
                    </td>

                    <td className="px-5 py-4">
                      <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">
                        {customer.orderCount || 0} Orders
                      </span>
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-500">
                      {formatDate(customer.createdAt)}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">

                        <button
                          onClick={() => setSelectedCustomer(customer)}
                          className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                        >
                          View
                        </button>

                        <button
                          onClick={() => deleteCustomer(customer._id)}
                          className="text-red-600 hover:text-red-800 text-sm font-medium"
                        >
                          Delete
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

      {/* CUSTOMER DETAILS MODAL */}
      {selectedCustomer && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">

          <div className="bg-white w-full max-w-lg rounded-xl shadow-xl">

            <div className="flex justify-between items-center p-5 border-b">

              <h2 className="text-xl font-bold text-slate-800">
                Customer Details
              </h2>

              <button
                onClick={() => setSelectedCustomer(null)}
                className="text-slate-500 hover:text-red-500 text-2xl"
              >
                &times;
              </button>

            </div>

            <div className="p-6 space-y-5">

              <div className="flex items-center gap-4">

                <div className="w-16 h-16 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-2xl font-bold">
                  {selectedCustomer.name?.charAt(0).toUpperCase() || "C"}
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-800">
                    {selectedCustomer.name}
                  </h3>

                  <p className="text-sm text-slate-500">
                    Registered Customer
                  </p>
                </div>

              </div>

              <div className="border-t pt-4 space-y-3">

                <div>
                  <p className="text-xs text-slate-400">
                    Full Name
                  </p>

                  <p className="text-sm font-medium text-slate-700">
                    {selectedCustomer.name}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-400">
                    Email Address
                  </p>

                  <p className="text-sm font-medium text-slate-700">
                    {selectedCustomer.email}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-400">
                    Total Orders
                  </p>

                  <p className="text-sm font-medium text-slate-700">
                    {selectedCustomer.orderCount || 0}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-400">
                    Registration Date
                  </p>

                  <p className="text-sm font-medium text-slate-700">
                    {formatDate(selectedCustomer.createdAt)}
                  </p>
                </div>

              </div>

            </div>

            <div className="p-5 border-t flex justify-end">

              <button
                onClick={() => setSelectedCustomer(null)}
                className="bg-slate-800 hover:bg-slate-900 text-white px-5 py-2 rounded-lg"
              >
                Close
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}

export default Customers;
