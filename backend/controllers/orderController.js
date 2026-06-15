const Order = require("../models/Order");
const Cart = require("../models/Cart");

/* CREATE ORDER */
exports.createOrder = async (req, res) => {

    try {

        const order = await Order.create({
            user: req.user.id,
            items: req.body.items,
            subtotal: req.body.subtotal,
            gst: req.body.gst,
            shipping: req.body.shipping,
            total: req.body.total,
            paymentMethod: req.body.paymentMethod
        });

        /* 🔥 CLEAR CART AFTER ORDER */
        await Cart.deleteMany({ user: req.user.id });

        res.status(201).json(order);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

/* GET MY ORDERS */
exports.getOrders = async (req, res) => {

    try {

        const orders = await Order.find({
            user: req.user.id
        }).populate("items.product");

        res.status(200).json(orders);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

/* GET SINGLE ORDER */
exports.getOrderById = async (req, res) => {

    try {

        const order = await Order.findById(req.params.id)
            .populate("items.product");

        if (!order) {
            return res.status(404).json({
                message: "Order Not Found"
            });
        }

        res.status(200).json(order);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};