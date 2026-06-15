const API_URL = "http://localhost:5000/api";

/* =====================
GET TOKEN
===================== */
function getToken() {
    return localStorage.getItem("token");
}

/* =====================
RUN ON PAGE LOAD
===================== */
document.addEventListener("DOMContentLoaded", () => {
    updateUserNav();
    updateCartCount();
    updateWishlistCount();
});

/* =====================
USER NAV
===================== */
function updateUserNav() {

    const userNav = document.getElementById("userNav");

    if (!userNav) return;

    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

    userNav.innerHTML = loggedInUser
        ? `<a href="profile.html">My Profile</a>`
        : `<a href="login.html">Login</a>`;
}

/* =====================
CART COUNT (FIXED)
===================== */
async function updateCartCount() {

    const cartCount = document.getElementById("cartCount");
    if (!cartCount) return;

    const token = getToken();

    if (!token) {
        cartCount.textContent = "0";
        return;
    }

    try {

        const res = await fetch(`${API_URL}/cart`, {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        const data = await res.json();

        console.log("CART RESPONSE:", data);

        let count = 0;

        if (Array.isArray(data)) {
            count = data.length;
        } else if (data.cart) {
            count = data.cart.length;
        } else if (data.items) {
            count = data.items.length;
        }

        cartCount.textContent = count;

    } catch (err) {
        console.log("Cart error:", err);
        cartCount.textContent = "0";
    }
}

/* =====================
WISHLIST COUNT (FIXED)
===================== */
async function updateWishlistCount() {

    const wishlistCount = document.getElementById("wishlistCount");
    if (!wishlistCount) return;

    const token = getToken();

    if (!token) {
        wishlistCount.textContent = "0";
        return;
    }

    try {

        const res = await fetch(`${API_URL}/wishlist`, {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        const data = await res.json();

        console.log("WISHLIST RESPONSE:", data);

        let count = 0;

        if (Array.isArray(data)) {
            count = data.length;
        } else if (data.items) {
            count = data.items.length;
        }

        wishlistCount.textContent = count;

    } catch (err) {
        console.log("Wishlist error:", err);
        wishlistCount.textContent = "0";
    }
}

/* =====================
GLOBAL REFRESH FUNCTION
===================== */
window.refreshCounts = function () {
    updateCartCount();
    updateWishlistCount();
};

/* =====================
AUTO FIX AFTER LOGIN DELAY
===================== */
setTimeout(() => {
    updateCartCount();
    updateWishlistCount();
}, 800);