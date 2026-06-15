const express =
require("express");

const {

getProfile,
saveAddress,
getAddresses

} = require(
"../controllers/profileController"
);

const protect =
require(
"../middleware/authMiddleware"
);

const router =
express.Router();

router.get(
"/",
protect,
getProfile
);

router.post(
"/address",
protect,
saveAddress
);

router.get(
"/address",
protect,
getAddresses
);

module.exports =
router;