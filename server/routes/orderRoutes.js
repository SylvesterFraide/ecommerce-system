const express = require("express");
const router = express.Router();

const {
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
  deleteOrder,
  getMyOrders,
} = require("../controllers/orderController");

const { protect, authorizeRoles } = require("../middleware/authMiddleware");

// CUSTOMER ROUTES

// Create an order
router.post("/", protect, authorizeRoles("customer"), createOrder);

// Get logged-in customer's orders
router.get("/my-orders", protect, authorizeRoles("customer"), getMyOrders);

// ADMIN ROUTES

// Get all orders
router.get("/", protect, authorizeRoles("admin"), getOrders);

// Get single order
router.get("/:id", protect, authorizeRoles("admin"), getOrderById);

// Update order status
router.patch("/:id", protect, authorizeRoles("admin"), updateOrderStatus);

// Delete order
router.delete("/:id", protect, authorizeRoles("admin"), deleteOrder);

module.exports = router;
