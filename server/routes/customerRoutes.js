
const express = require("express");
const router = express.Router();

const {
  getCustomers,
  getCustomerById,
  deleteCustomer
} = require("../controllers/customerController");

const {
  protect,
  authorizeRoles
} = require("../middleware/authMiddleware");

// Admin: Get all customers
router.get("/", protect, authorizeRoles("admin"), getCustomers);

// Admin: Get one customer
router.get("/:id", protect, authorizeRoles("admin"), getCustomerById);

// Admin: Delete customer
router.delete("/:id", protect, authorizeRoles("admin"), deleteCustomer);

module.exports = router;
