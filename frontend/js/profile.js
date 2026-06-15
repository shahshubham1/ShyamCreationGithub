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

loadProfile();

loadAddresses();

/* =====================
LOAD PROFILE
===================== */

async function loadProfile(){

try{

const response =
await fetch(
`${API_URL}/profile`,
{
headers:{

Authorization:
`Bearer ${token}`

}
}
);

const user =
await response.json();

document.getElementById(
"profileName"
).textContent =
user.name;

document.getElementById(
"profileEmail"
).textContent =
user.email;

}
catch(error){

console.log(error);

}

}

/* =====================
SAVE ADDRESS
===================== */

async function saveAddress(){

const address =
document.getElementById(
"addressInput"
).value;

if(!address){

alert(
"Enter Address"
);

return;

}

try{

await fetch(
`${API_URL}/profile/address`,
{
method:"POST",

headers:{

"Content-Type":
"application/json",

Authorization:
`Bearer ${token}`

},

body:JSON.stringify({

fullName:
document.getElementById(
"profileName"
).textContent,

phone:"",

addressLine1:
address,

addressLine2:"",
city:"",
state:"",
pincode:""

})

}
);

alert(
"Address Saved"
);

loadAddresses();

}
catch(error){

console.log(error);

}

}

/* =====================
LOAD ADDRESSES
===================== */

async function loadAddresses(){

try{

const response =
await fetch(
`${API_URL}/profile/address`,
{
headers:{

Authorization:
`Bearer ${token}`

}
}
);

const addresses =
await response.json();

const container =
document.getElementById(
"savedAddress"
);

if(!addresses.length){

container.innerHTML =
"No Address Saved";

return;

}

container.innerHTML =
addresses.map(addr => `

<p>
${addr.addressLine1}
</p>

`).join("");

}
catch(error){

console.log(error);

}

}

/* =====================
LOGOUT
===================== */

function logout(){

localStorage.removeItem(
"token"
);

localStorage.removeItem(
"loggedInUser"
);

window.location.href =
"login.html";

}