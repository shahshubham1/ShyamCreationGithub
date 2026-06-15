const API_URL = "http://localhost:5000/api";

const token = localStorage.getItem("token");

if (!token) {
    window.location.href = "login.html";
}

const container = document.getElementById("ordersContainer");

async function loadOrders() {

    try {

        const response = await fetch(`${API_URL}/orders`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        const orders = await response.json();

        if (!orders.length) {
            container.innerHTML = "<h3>No Orders Found</h3>";
            return;
        }

        container.innerHTML = "";

        orders.forEach(order => {

            container.innerHTML += `

                <div class="order-card">

                    <h3>Order ID: ${order._id}</h3>

                    <p>Status: ${order.status}</p>

                    <p>Total: ₹${order.total}</p>

                    <p>Date: ${new Date(order.createdAt).toLocaleDateString()}</p>

                    <h4>Items:</h4>

                    ${order.items.map(item => `
                        <p>
                            ${item.quantity} × ₹${item.price}
                        </p>
                    `).join("")}

                </div>

                <hr/>

            `;
        });

    } catch (error) {
        console.log(error);
        container.innerHTML = "<h3>Error loading orders</h3>";
    }
}

loadOrders();