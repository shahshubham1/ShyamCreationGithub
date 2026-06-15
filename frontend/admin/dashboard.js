const API_URL = "http://localhost:5000/api";

const token = localStorage.getItem("token");

/* =====================
PROTECT ADMIN PAGE
===================== */

if (!token) {
    window.location.href = "../login.html";
}

/* =====================
LOAD DASHBOARD STATS
===================== */

async function loadStats() {

    const res = await fetch(`${API_URL}/admin/dashboard`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    const data = await res.json();

    document.getElementById("usersCount").textContent = data.users;
    document.getElementById("productsCount").textContent = data.products;
    document.getElementById("ordersCount").textContent = data.orders;
}

loadStats();

/* =====================
ADD PRODUCT
===================== */

const productForm = document.getElementById("productForm");

productForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const product = {
        name: document.getElementById("name").value,
        category: document.getElementById("category").value,
        price: document.getElementById("price").value,
        image: document.getElementById("image").value
    };

    await fetch(`${API_URL}/products`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(product)
    });

    alert("Product Added!");
    location.reload();
});

/* =====================
LOAD PRODUCTS
===================== */

async function loadProducts() {

    const res = await fetch(`${API_URL}/products`);
    const products = await res.json();

    const container = document.getElementById("productList");

    container.innerHTML = products.map(p => `
        <div class="product-item">
            <span>${p.name} - ₹${p.price}</span>
            <button onclick="deleteProduct('${p._id}')">Delete</button>
        </div>
    `).join("");
}

loadProducts();

/* =====================
DELETE PRODUCT
===================== */

async function deleteProduct(id) {

    await fetch(`${API_URL}/admin/product/${id}`, {
        method: "DELETE",
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    alert("Deleted");
    loadProducts();
}

/* =====================
LOAD ORDERS
===================== */

async function loadOrders() {

    const res = await fetch(`${API_URL}/admin/orders`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    const orders = await res.json();

    const container = document.getElementById("ordersList");

    container.innerHTML = orders.map(o => `
        <div class="order-item">
            <span>${o._id} - ₹${o.total}</span>
        </div>
    `).join("");
}

loadOrders();

/* =====================
LOGOUT
===================== */

function logout() {
    localStorage.clear();
    window.location.href = "../login.html";
}