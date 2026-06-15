const API_URL = "http://localhost:5000/api";

let products = [];

/* =====================
FETCH PRODUCTS
===================== */
async function loadFeaturedProducts() {

    try {

        const res = await fetch(`${API_URL}/products`);
        products = await res.json();

        // show only first 4 products as featured
        renderFeatured(products.slice(0, 4));

    } catch (error) {
        console.log(error);
    }
}

/* =====================
RENDER FEATURED PRODUCTS
===================== */
function renderFeatured(list) {

    const container = document.getElementById("featuredProducts");

    if (!container) return;

    container.innerHTML = "";

    list.forEach(p => {

        container.innerHTML += `
        <div class="product-card">

            <img src="${p.image}" />

            <h3>${p.name}</h3>

            <p>₹${p.price}</p>

            <button onclick="addToCart('${p._id}')">
                Add to Cart
            </button>

            <div onclick="addToWishlist('${p._id}')" style="
                cursor:pointer;
                margin-top:10px;
                font-size:18px;">
                ❤ Wishlist
            </div>

        </div>
        `;
    });
}

/* =====================
TOKEN
===================== */
function getToken() {
    return localStorage.getItem("token");
}

/* =====================
ADD TO CART
===================== */
async function addToCart(id) {

    const token = getToken();

    if (!token) {
        alert("Login required");
        return;
    }

    const res = await fetch(`${API_URL}/cart`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
            product: id,
            quantity: 1
        })
    });

    const data = await res.json();

    if (!res.ok) {
        alert(data.message || "Error");
        return;
    }

    alert("Added to cart");
}

/* =====================
ADD TO WISHLIST
===================== */
async function addToWishlist(id) {

    const token = getToken();

    if (!token) {
        alert("Login required");
        return;
    }

    const res = await fetch(`${API_URL}/wishlist`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
            product: id
        })
    });

    const data = await res.json();

    if (!res.ok) {
        alert(data.message || "Error");
        return;
    }

    alert("Added to wishlist");
}

/* =====================
INIT
===================== */
loadFeaturedProducts();

/* =====================
GLOBAL ACCESS
===================== */
window.addToCart = addToCart;
window.addToWishlist = addToWishlist;