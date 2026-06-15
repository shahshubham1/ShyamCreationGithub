const API_URL = "http://localhost:5000/api";

function getToken() {
    return localStorage.getItem("token");
}

/* =====================
LOAD WISHLIST
===================== */
async function loadWishlist() {

    const container = document.getElementById("wishlistItems");

    if (!container) {
        console.error("wishlistItems div not found");
        return;
    }

    const token = getToken();

    if (!token) {
        container.innerHTML = "<h3>Please login first</h3>";
        return;
    }

    try {

        const res = await fetch(`${API_URL}/wishlist`, {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        const data = await res.json();

        console.log("Wishlist:", data);

        if (!res.ok) {
            container.innerHTML = "<h3>Error loading wishlist</h3>";
            return;
        }

        if (!data.length) {
            container.innerHTML = "<h3>Your wishlist is empty</h3>";
            return;
        }

        container.innerHTML = "";

        data.forEach(item => {

            const p = item.product;

            container.innerHTML += `
                <div class="product-card">

                    <img src="${p.image}" />

                    <h3>${p.name}</h3>

                    <p>₹${p.price}</p>

                    <button onclick="removeItem('${item._id}')">
                        Remove
                    </button>

                </div>
            `;
        });

    } catch (err) {
        console.log(err);
        container.innerHTML = "<h3>Server Error</h3>";
    }
}

/* =====================
REMOVE ITEM
===================== */
async function removeItem(id) {

    const token = getToken();

    const res = await fetch(`${API_URL}/wishlist/${id}`, {
        method: "DELETE",
        headers: {
            "Authorization": `Bearer ${token}`
        }
    });

    const data = await res.json();

    if (!res.ok) {
        alert(data.message || "Error");
        return;
    }

    loadWishlist();
}

/* =====================
INIT
===================== */
loadWishlist();