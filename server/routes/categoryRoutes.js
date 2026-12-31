const express = require("express");
const router = express.Router();

const {
  createCategory,
  getCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
} = require("../controllers/categoryController");

const { protect, authorizeRoles } = require("../middleware/authMiddleware");

// Get all categories
router.get("/", getCategories);

// Get one category
router.get("/:id", getCategoryById);

// Create category (admin only)
router.post("/", protect, authorizeRoles("admin"), createCategory);

// Update category (admin only)
router.patch("/:id", protect, authorizeRoles("admin"), updateCategory);

// Delete category (admin only)
router.delete("/:id", protect, authorizeRoles("admin"), deleteCategory);

module.exports = router;
