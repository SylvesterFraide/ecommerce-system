import { Package, ShoppingCart, Users, DollarSign } from "lucide-react";

const stats = [
  {
    title: "Total Products",
    value: "120",
    icon: Package,
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "Total Orders",
    value: "85",
    icon: ShoppingCart,
    color: "bg-green-100 text-green-600",
  },
  {
    title: "Total Customers",
    value: "64",
    icon: Users,
    color: "bg-purple-100 text-purple-600",
  },
  {
    title: "Total Revenue",
    value: "KES 125,000",
    icon: DollarSign,
    color: "bg-orange-100 text-orange-600",
  },
];

function Dashboard() {
  const recentOrders = [
    {
      id: "#ORD001",
      customer: "Jade Caden",
      amount: "KES 2,500",
      status: "Completed",
    },
    {
      id: "#ORD002",
      customer: "Mary Jane",
      amount: "KES 4,000",
      status: "Pending",
    },
    {
      id: "#ORD003",
      customer: "Peter Kim",
      amount: "KES 1,800",
      status: "Processing",
    },
    {
      id: "#ORD004",
      customer: "Ann Wanjiku",
      amount: "KES 3,200",
      status: "Completed",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          Dashboard Overview
        </h1>
        <p className="text-slate-500 mt-1">
          Here's what's happening in your store today.
        </p>
      </div>

      {/* Statistics Cards */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="bg-white p-6 rounded-xl shadow-sm border border-slate-100"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">{stat.title}</p>

                  <h2 className="text-2xl font-bold mt-2 text-slate-800">
                    {stat.value}
                  </h2>
                </div>

                <div className={`p-3 rounded-lg ${stat.color}`}>
                  <Icon size={25} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Orders */}

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b">
          <h2 className="text-lg font-semibold text-slate-800">
            Recent Orders
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 text-sm">
              <tr>
                <th className="p-4">Order ID</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id} className="border-t text-sm">
                  <td className="p-4 font-medium">{order.id}</td>
                  <td className="p-4">{order.customer}</td>
                  <td className="p-4">{order.amount}</td>
                  <td className="p-4">
                    <span className="px-3 py-1 rounded-full text-xs bg-green-100 text-green-700">
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
