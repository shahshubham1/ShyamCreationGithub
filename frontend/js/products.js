const API_URL = "http://localhost:5000/api";

let products = [];

/* =====================
FETCH PRODUCTS
===================== */
async function loadProducts() {

    try {

        const res = await fetch(`${API_URL}/products`);
        products = await res.json();

        renderProducts(products);

    } catch (error) {
        console.log(error);
        document.getElementById("productsContainer").innerHTML =
            "<h3>Failed to load products</h3>";
    }
}

/* =====================
RENDER PRODUCTS
===================== */
function renderProducts(list) {

    const container = document.getElementById("productsContainer");

    container.innerHTML = "";

    list.forEach(p => {

        container.innerHTML += `
        <div class="product-card">

            <div class="wishlist-icon" onclick="addToWishlist('${p._id}')">
                ❤
            </div>

            <img src="${p.image}" />

            <h3>${p.name}</h3>

            <p>₹${p.price}</p>

            <div class="product-actions">

                <button class="btn" onclick="addToCart('${p._id}')">
                    Add to Cart
                </button>

            </div>

        </div>
        `;
    });
}

/* =====================
GET TOKEN
===================== */
function getToken() {
    return localStorage.getItem("token");
}

/* =====================
ADD TO CART (FIXED)
===================== */
async function addToCart(id) {

    const token = getToken();

    if (!token) {
        alert("Please login first");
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
        alert(data.message || "Error adding to cart");
        return;
    }

    alert("Added to cart ✅");

    /* 🔥 IMPORTANT FIX */
    if (window.refreshCounts) {
        window.refreshCounts();
    }
}

/* =====================
ADD TO WISHLIST (FIXED)
===================== */
async function addToWishlist(id) {

    const token = getToken();

    if (!token) {
        alert("Please login first");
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
        alert(data.message || "Error wishlist");
        return;
    }

    alert("Added to wishlist ❤️");

    /* 🔥 IMPORTANT FIX */
    if (window.refreshCounts) {
        window.refreshCounts();
    }
}

/* =====================
SEARCH
===================== */
document.getElementById("searchInput")
.addEventListener("input", (e) => {

    const value = e.target.value.toLowerCase();

    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(value)
    );

    renderProducts(filtered);
});

/* =====================
INIT
===================== */
loadProducts();

/* =====================
GLOBAL ACCESS
===================== */
window.addToCart = addToCart;
window.addToWishlist = addToWishlist;