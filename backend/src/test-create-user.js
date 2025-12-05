import fetch from "node-fetch";

const response = await fetch("http://localhost:3000/users", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    email: "damien@example.com",
    password: "secret",
    name: "Damien"
  })
});


const data = await response.json();
console.log(data);
