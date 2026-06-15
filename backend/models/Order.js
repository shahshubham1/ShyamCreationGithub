const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    items: [
        {
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Product"
            },

            quantity: {
                type: Number,
                default: 1
            },

            price: Number
        }
    ],

    subtotal: Number,

    gst: Number,

    shipping: Number,

    total: Number,

    status: {
        type: String,
        default: "Pending"
    },

    paymentMethod: {
        type: String,
        default: "COD"
    }

},
{
    timestamps: true
});

module.exports =
mongoose.model(
    "Order",
    orderSchema
);