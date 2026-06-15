const API_URL = "http://localhost:5000/api";

const token = localStorage.getItem("token");

if (!token) {
    window.location.href = "login.html";
}

/* =====================
LOAD CART SUMMARY (optional sync)
===================== */
async function loadSummary() {
    const response = await fetch(`${API_URL}/cart`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    const cart = await response.json();

    let subtotal = 0;

    cart.forEach(item => {
        subtotal += item.product.price * item.quantity;
    });

    const gst = Math.round(subtotal * 0.18);
    const shipping = subtotal > 0 ? 99 : 0;
    const total = subtotal + gst + shipping;

    document.getElementById("subtotal").textContent = `₹${subtotal}`;
    document.getElementById("gst").textContent = `₹${gst}`;
    document.getElementById("shipping").textContent = `₹${shipping}`;
    document.getElementById("grandTotal").textContent = `₹${total}`;
}

loadSummary();

/* =====================
PLACE ORDER
===================== */

const checkoutForm = document.getElementById("checkoutForm");

if (checkoutForm) {
    checkoutForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        try {
            // get cart first
            const cartRes = await fetch(`${API_URL}/cart`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            const cart = await cartRes.json();

            if (!cart.length) {
                alert("Cart is empty");
                return;
            }

            let subtotal = 0;

            const items = cart.map(item => {
                subtotal += item.product.price * item.quantity;

                return {
                    product: item.product._id,
                    quantity: item.quantity,
                    price: item.product.price
                };
            });

            const gst = Math.round(subtotal * 0.18);
            const shipping = subtotal > 0 ? 99 : 0;
            const total = subtotal + gst + shipping;

            const orderData = {
                items,
                subtotal,
                gst,
                shipping,
                total,
                paymentMethod: "COD"
            };

            const response = await fetch(`${API_URL}/orders`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(orderData)
            });

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || "Order failed");
                return;
            }

            alert("Order placed successfully!");

            // clear cart (optional if backend supports)
            localStorage.removeItem("cart");

            window.location.href = "orders.html";

        } catch (error) {
            console.log(error);
            alert("Server Error");
        }
    });
}