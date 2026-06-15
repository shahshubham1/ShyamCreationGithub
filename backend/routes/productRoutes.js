const express =
require("express");

const {

getProducts,
getProductById,
createProduct

} = require(
"../controllers/productController"
);

const protect =
require(
"../middleware/authMiddleware"
);

const router =
express.Router();

/* GET ALL PRODUCTS */

router.get(
"/",
getProducts
);

/* GET PRODUCT */

router.get(
"/:id",
getProductById
);

/* CREATE PRODUCT */

router.post(
"/",
protect,
createProduct
);

module.exports =
router;