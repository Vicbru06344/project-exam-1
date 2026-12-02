// Gets the cart from localStorage (or an empyt list)
let cart = JSON.parse(localStorage.getItem("cart")) || [];
const cartContainer = document.querySelector("#cart");

// Lets you see all products in th car
function showCart() {
    if (cart.length === 0) {
        cartContainer.innerHTML = `<p>Handlekurven er tom</p><a href="../index.html"
    class="btn">Fortsett å handle</a>`;
        return;
    }

    let html = "";
    let total = 0;
    for (const item of cart) {
        total += item.price * item.quantity;
        html += `
    <div class="cart-item">
    <img src="${item.image}" alt="${item.title}">
    <div>
    <h2>${item.title}</h2>
    <p class="price">${item.price} kr</p>
    </div>
    </div>`;
    }
    html += `<p class="cart-total">Totalt: ${total.toFixed(2)} kr</p>`;
    cartContainer.innerHTML = html;
}

showCart();
