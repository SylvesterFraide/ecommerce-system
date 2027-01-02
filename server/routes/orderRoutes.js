
const express = require("express");
const router = express.Router();

const {
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
  deleteOrder
} = require("../controllers/orderController");

const {
  protect,
  authorizeRoles
} = require("../middleware/authMiddleware");

// Create an order
router.post("/", protect, authorizeRoles("customer"), createOrder);

// Admin: Get all orders
router.get("/", protect, authorizeRoles("admin"), getOrders);

// Admin: Get one order
router.get("/:id", protect, authorizeRoles("admin"), getOrderById);

// Admin: Update order status
router.patch("/:id", protect, authorizeRoles("admin"), updateOrderStatus);

// Admin: Delete order
router.delete("/:id", protect, authorizeRoles("admin"), deleteOrder);

module.exports = router;
