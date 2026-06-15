const API_URL =
"http://localhost:5000/api";

const token =
localStorage.getItem(
"token"
);

if(!token){

window.location.href =
"login.html";

}

const cartItems =
document.getElementById(
"cartItems"
);

/* =====================
LOAD CART
===================== */

async function loadCart(){

try{

const response =
await fetch(
`${API_URL}/cart`,
{
headers:{
Authorization:
`Bearer ${token}`
}
}
);

const cart =
await response.json();

renderCart(cart);

}
catch(error){

console.log(error);

}

}

/* =====================
RENDER CART
===================== */

function renderCart(cart){

cartItems.innerHTML = "";

let subtotal = 0;

cart.forEach(item => {

subtotal +=
item.product.price *
item.quantity;

cartItems.innerHTML += `

<div class="cart-item">

<img
src="${item.product.image}"
width="120">

<div>

<h3>
${item.product.name}
</h3>

<p>
₹${item.product.price}
</p>

<p>
Qty:
${item.quantity}
</p>

</div>

<button
onclick="removeItem(
'${item._id}'
)">

Remove

</button>

</div>

`;

});

updateSummary(subtotal);

}

/* =====================
SUMMARY
===================== */

function updateSummary(subtotal){

const gst =
Math.round(
subtotal * 0.18
);

const shipping =
subtotal > 0
? 99
: 0;

const total =
subtotal +
gst +
shipping;

document.getElementById(
"subtotal"
).textContent =
`₹${subtotal}`;

document.getElementById(
"gst"
).textContent =
`₹${gst}`;

document.getElementById(
"shipping"
).textContent =
`₹${shipping}`;

document.getElementById(
"grandTotal"
).textContent =
`₹${total}`;

}

/* =====================
REMOVE
===================== */

async function removeItem(id){

try{

await fetch(
`${API_URL}/cart/${id}`,
{
method:"DELETE",

headers:{
Authorization:
`Bearer ${token}`
}
}
);

loadCart();

}
catch(error){

console.log(error);

}

}

loadCart();

function goToCheckout() {

    const token = localStorage.getItem("token");

    if (!token) {
        alert("Please login first");
        window.location.href = "login.html";
        return;
    }

    window.location.href = "checkout.html";
}

/* make it globally available */
window.goToCheckout = goToCheckout;