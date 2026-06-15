const express = require("express");

const {
    getCart,
    addToCart,
    removeFromCart,
    clearCart
} = require("../controllers/cartController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

/* =====================
GET USER CART
===================== */
router.get("/", protect, getCart);

/* =====================
ADD ITEM TO CART
===================== */
router.post("/", protect, addToCart);

/* =====================
REMOVE SINGLE ITEM
===================== */
router.delete("/:id", protect, removeFromCart);

/* =====================
CLEAR ENTIRE CART (USED AFTER ORDER)
===================== */
router.delete("/clear/all", protect, clearCart);

module.exports = router;