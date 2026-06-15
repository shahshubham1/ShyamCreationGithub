const Wishlist = require("../models/Wishlist");

/* GET */
exports.getWishlist = async (req, res) => {

try {

const items = await Wishlist.find({
    user: req.user.id
}).populate("product");

res.json(items);

} catch (err) {
res.status(500).json({ message: err.message });
}

};

/* ADD */
exports.addToWishlist = async (req, res) => {

try {

const { product } = req.body;

const userId = req.user.id;

if (!product) {
return res.status(400).json({ message: "Product required" });
}

const exists = await Wishlist.findOne({
    user: userId,
    product
});

if (exists) {
return res.status(200).json({ message: "Already in wishlist" });
}

const item = await Wishlist.create({
    user: userId,
    product
});

res.status(201).json(item);

} catch (err) {
res.status(500).json({ message: err.message });
}

};

/* DELETE */
exports.removeFromWishlist = async (req, res) => {

try {

await Wishlist.findByIdAndDelete(req.params.id);

res.json({ message: "Removed" });

} catch (err) {
res.status(500).json({ message: err.message });
}

};