
const express = require("express");

const router = express.Router();

const {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct
} = require("../controllers/productController");

const {
  protect,
  authorizeRoles
} = require("../middleware/authMiddleware");

const upload = require("../middleware/upload");

// Public routes
router.get("/", getProducts);
router.get("/:id", getProductById);

// Admin-only routes
router.post(
  "/",
  protect,
  authorizeRoles("admin"),
  upload.single("image"),
  createProduct
);

router.patch(
  "/:id",
  protect,
  authorizeRoles("admin"),
  upload.single("image"),
  updateProduct
);

router.delete(
  "/:id",
  protect,
  authorizeRoles("admin"),
  deleteProduct
);

module.exports = router;
