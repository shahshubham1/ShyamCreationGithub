const API_URL = "http://localhost:5000/api";

/* =========================
REGISTER
========================= */

const registerForm =
document.getElementById(
"registerForm"
);

if(registerForm){

registerForm.addEventListener(
"submit",
async function(e){

e.preventDefault();

const name =
document.getElementById(
"registerName"
).value;

const email =
document.getElementById(
"registerEmail"
).value;

const password =
document.getElementById(
"registerPassword"
).value;

try{

const response =
await fetch(
`${API_URL}/auth/register`,
{
method:"POST",

headers:{
"Content-Type":
"application/json"
},

body:JSON.stringify({

name,
email,
password

})
}
);

const data =
await response.json();

if(!response.ok){

alert(
data.message
);

return;

}

alert(
"Account Created Successfully"
);

window.location.href =
"login.html";

}
catch(error){

alert(
"Server Error"
);

}

});
}

/* =========================
LOGIN
========================= */

const loginForm =
document.getElementById(
"loginForm"
);

if(loginForm){

loginForm.addEventListener(
"submit",
async function(e){

e.preventDefault();

const email =
document.getElementById(
"loginEmail"
).value;

const password =
document.getElementById(
"loginPassword"
).value;

try{

const response =
await fetch(
`${API_URL}/auth/login`,
{
method:"POST",

headers:{
"Content-Type":
"application/json"
},

body:JSON.stringify({

email,
password

})
}
);

const data =
await response.json();

if(!response.ok){

alert(
data.message
);

return;

}

localStorage.setItem(
"token",
data.token
);

localStorage.setItem(
"loggedInUser",
JSON.stringify(
data.user
)
);

alert(
"Login Successful"
);

window.location.href =
"index.html";

}
catch(error){

alert(
"Server Error"
);

}

});

}