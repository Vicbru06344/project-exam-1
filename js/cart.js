// Gets the cart from localStorage (or an empty list)
let cart = JSON.parse(localStorage.getItem("cart")) || [];
const cartContainer = document.querySelector("#cart");

// Lets you see all the products in the cart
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
    <button class="remove-btn" data-id="${item.id}">Fjern</button>
    </div>
    <div class="quantity">
    <button class="quantity-btn" data-id="${item.id}" data-action="minus"
    aria-label="Fjern én">-</button>
    <span>${item.quantity}</span>
    <button class="quantity-btn" data-id="${item.id}" data-action="plus"
    aria-label="Legg til én">+</button>
        </div>
        </div>`;

    }
    html += `<p class="cart-total">Totalt: ${total.toFixed(2)} kr</p>`;
    html += `
    <div class="cart-actions">
    <button class="btn btn-secondary" id="clear-cart">Tøm handlekurven</button>
    <a href="../checkout/index.html" class="btn">Gå til kassen</a>
    </div>`;
    cartContainer.innerHTML = html;
}

showCart();

// Listens for clicks on the + (plus) and - (minus) and "Fjern" buttons
cartContainer.addEventListener("click", (event) => {
    const button = event.target;

    // Empties the cart
    if (button.id === "clear-cart") {
        cart = [];
        localStorage.setItem("cart", JSON.stringify(cart));
        showCart();
        updateCartCount();
        return;
    }

    // Removes the product when "Fjern" is clicked
    if (button.classList.contains("remove-btn")) {
        cart = cart.filter((item) => item.id !== button.dataset.id);
        localStorage.setItem("cart", JSON.stringify(cart));
        showCart();
        updateCartCount();
        return;
    }

    if (!button.classList.contains("quantity-btn")) {
        return;
    }

    const id = button.dataset.id;
    const item = cart.find((item) => item.id === id);

    if(button.dataset.action === "plus") {
        item.quantity += 1;
    } else {
        item.quantity -= 1;
    }

    // removes the product from the cart if the quantity becomes 0
    if (item.quantity === 0) {
        cart = cart.filter((item) => item.id !== id);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    showCart();
    updateCartCount();
});
