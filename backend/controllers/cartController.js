const Cart = require("../models/Cart");

/* =====================
GET CART
===================== */

exports.getCart = async (req, res) => {

    try {

        const cart = await Cart.find({
            user: req.user.id
        }).populate("product");

        res.status(200).json(cart);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

/* =====================
ADD TO CART (FIXED - NO DUPLICATES)
===================== */

exports.addToCart = async (req, res) => {

    try {

        const { product, quantity } = req.body;

        const userId = req.user.id;

        let cartItem = await Cart.findOne({
            user: userId,
            product
        });

        if (cartItem) {

            cartItem.quantity += quantity || 1;
            await cartItem.save();

        } else {

            cartItem = await Cart.create({
                user: userId,
                product,
                quantity: quantity || 1
            });

        }

        res.status(200).json(cartItem);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

/* =====================
REMOVE ITEM
===================== */

exports.removeFromCart = async (req, res) => {

    try {

        await Cart.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: "Item Removed"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

/* =====================
CLEAR CART (OPTIONAL - for checkout)
===================== */

exports.clearCart = async (req, res) => {

    try {

        await Cart.deleteMany({ user: req.user.id });

        res.status(200).json({
            success: true,
            message: "Cart Cleared"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};