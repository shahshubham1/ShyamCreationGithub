const express =
require("express");

const {

getDashboard,
getAllOrders,
deleteProduct

} = require(
"../controllers/adminController"
);

const protect =
require(
"../middleware/authMiddleware"
);

const router =
express.Router();

router.get(
"/dashboard",
protect,
getDashboard
);

router.get(
"/orders",
protect,
getAllOrders
);

router.delete(
"/product/:id",
protect,
deleteProduct
);

module.exports =
router;