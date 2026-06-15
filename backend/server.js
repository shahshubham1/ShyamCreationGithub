const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const productRoutes =require("./routes/productRoutes");
const cartRoutes =require("./routes/cartRoutes");
const wishlistRoutes =require("./routes/wishlistRoutes");
const orderRoutes =require("./routes/orderRoutes");
const profileRoutes =require("./routes/profileRoutes");
const adminRoutes =require("./routes/adminRoutes");

dotenv.config();

/* =========================
DATABASE CONNECTION
========================= */

connectDB();

/* =========================
EXPRESS APP
========================= */

const app = express();

/* =========================
MIDDLEWARE
========================= */

app.use(cors());

app.use(express.json());

/* =========================
ROUTES
========================= */
app.get("/", (req, res) => {

    res.send(
        "Shyam Creation Backend Running..."
    );

});

/* AUTH ROUTES */

app.use(
    "/api/auth",
    authRoutes
);

app.use(
"/api/products",
productRoutes
);

app.use(
"/api/cart",
cartRoutes
);

app.use(
"/api/wishlist",
wishlistRoutes
);

app.use(
"/api/orders",
orderRoutes
);

app.use(
"/api/profile",
profileRoutes
);

app.use(
"/api/admin",
adminRoutes
);

/* =========================
SERVER
========================= */

const PORT =
process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(
        `Server Running On Port ${PORT}`
    );

});