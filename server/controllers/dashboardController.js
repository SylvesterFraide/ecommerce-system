const Product = require("../models/product");
const Order = require("../models/Order");
const User = require("../models/User");

// GET DASHBOARD STATISTICS
exports.getDashboardStats = async (req, res) => {
  try {
    // Get all dashboard statistics
    const [
      totalProducts,
      totalOrders,
      totalCustomers,
      revenueResult,
      recentOrders,
      lowStockProducts,
    ] = await Promise.all([
      Product.countDocuments(),

      Order.countDocuments(),

      User.countDocuments({ role: "customer" }),

      Order.aggregate([
        {
          $match: {
            paymentStatus: "paid",
          },
        },
        {
          $group: {
            _id: null,
            totalRevenue: {
              $sum: "$totalPrice",
            },
          },
        },
      ]),

      Order.find()
        .populate("customer", "name email")
        .sort({ createdAt: -1 })
        .limit(5),

      Product.find({ stock: { $lte: 5 } })
        .sort({ stock: 1 })
        .limit(10),
    ]);

    const totalRevenue = revenueResult[0]?.totalRevenue || 0;

    res.status(200).json({
      stats: {
        totalProducts,
        totalOrders,
        totalCustomers,
        totalRevenue,
      },
      recentOrders,
      lowStockProducts,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to load dashboard statistics",
      error: error.message,
    });
  }
};
