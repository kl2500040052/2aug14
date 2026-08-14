let cart = [];
let total = 0;
async function loadPhones() {
try {
const response = await fetch('db.json'); // Promise
const data = await response.json(); // Await
const listDiv = document.getElementById('phoneList');
listDiv.innerHTML = '';
data.phones.forEach(phone => {
listDiv.innerHTML += `
<div class="card">
<img src="${phone.image}" alt="${phone.name}">
<h3>${phone.name}</h3>
<p><b>Color:</b> ${phone.color}</p>
<p><b>Storage:</b> ${phone.storage}</p>
<p><b>Price:</b> ₹${phone.price}</p>
<button onclick='addToCart(${JSON.stringify(phone)})'>Add to Cart</button>
</div>
`;
});
} catch (error) {
alert("Could not load phones");
}
}
function addToCart(phone) {
cart.push(phone);
total += phone.price;
document.getElementById('cartCount').innerText = cart.length;
document.getElementById('cartTotal').innerText = total;
alert(`${phone.name} added to cart!`);
}