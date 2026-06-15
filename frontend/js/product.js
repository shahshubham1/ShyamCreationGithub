const products = [

{
id:1,
name:"Designer Kurti",
category:"Kurti",
price:899,
description:"Premium designer kurti for everyday elegance.",
image:"https://picsum.photos/500/700?1"
},

{
id:2,
name:"Party Wear Dress",
category:"Dress",
price:1499,
description:"Beautiful party wear dress for special occasions.",
image:"https://picsum.photos/500/700?2"
},

{
id:3,
name:"Silk Saree",
category:"Saree",
price:2499,
description:"Luxury silk saree with premium fabric.",
image:"https://picsum.photos/500/700?3"
},

{
id:4,
name:"Women Top",
category:"Top",
price:699,
description:"Stylish women's top with modern design.",
image:"https://picsum.photos/500/700?4"
}

];

const params =
new URLSearchParams(
window.location.search
);

const productId =
Number(params.get("id"));

const product =
products.find(
p => p.id === productId
);

if(product){

document.getElementById(
"productImage"
).src = product.image;

document.getElementById(
"productName"
).textContent =
product.name;

document.getElementById(
"productCategory"
).textContent =
product.category;

document.getElementById(
"productPrice"
).textContent =
`₹${product.price}`;

document.getElementById(
"productDescription"
).textContent =
product.description;

}

document
.getElementById("addCartBtn")
.addEventListener("click",()=>{

let cart =
JSON.parse(
localStorage.getItem("cart")
) || [];

cart.push(productId);

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

alert("Added To Cart");

});

document
.getElementById("addWishlistBtn")
.addEventListener("click",()=>{

let wishlist =
JSON.parse(
localStorage.getItem("wishlist")
) || [];

wishlist.push(productId);

localStorage.setItem(
"wishlist",
JSON.stringify(wishlist)
);

alert("Added To Wishlist");

});

const relatedProducts =
document.getElementById(
"relatedProducts"
);

products
.filter(p => p.id !== productId)
.forEach(product => {

relatedProducts.innerHTML += `

<div class="related-card">

<img
src="${product.image}"
alt="${product.name}">

<h3>${product.name}</h3>

<p>₹${product.price}</p>

</div>

`;

});