// Checks if the user is logged in (if a token is saved)
const token = localStorage.getItem("token");
const userName = localStorage.getItem("name");
const loginLink = document.querySelector("#login-link");

// Shows "Logg ut" when you´re logged in
if (token) {
    loginLink.textContent = `Logg ut (${userName})`;

    // Logs the user out and deletes the saved token and name    
    loginLink.addEventListener("click", (event) => {
        event.preventDefault();
        localStorage.removeItem("name");
        localStorage.removeItem("token");
        window.location.reload();
    });
}

// Shows the quantity of products in the cart next to "Handlekurv" in menu
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const cartLink = document.querySelector("#cart-link");
    let count = 0;

    for (const item of cart) {
        count += item.quantity;
    }

    if (count > 0) {
        cartLink.textContent = `Handlekurv (${count})`;
    } else {
        cartLink.textContent = "Handlekurv";
    }
}
updateCartCount();