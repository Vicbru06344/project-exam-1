// Gets the cart from localStorage (or an empty list)
const cart = JSON.parse(localStorage.getItem("cart")) || [];
const form = document.querySelector("#checkout-form");
const formMessage = document.querySelector("#form-message");

// Shows the total price in the cart
let total = 0;
for (const item of cart) {
    total += item.price * item.quantity;
}

document.querySelector("#subtotal").textContent = `${total.toFixed(2)} kr`;
document.querySelector("#total").textContent = `${total.toFixed(2)} kr`;

// Checks the form when "Fullfør kjøp" is clicked
form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name =
        document.querySelector("#name").value.trim();
    const email =
        document.querySelector("#email").value.trim();
    const phone =
        document.querySelector("#phone").value.trim();
    const address =
        document.querySelector("#address").value.trim();
    const zip =
        document.querySelector("#zip").value.trim();
    const city =
        document.querySelector("#city").value.trim();

    // Clears old error messages
    for (const error of document.querySelectorAll(".error-text")) {
        error.textContent = "";
    }

    let isvalid = true;

    if (name === "") {
        document.querySelector("#name-error").textContent = "Skriv inn navnet ditt.";
        isvalid = false;
    }

    if (!email.includes("@")) {
        document.querySelector("#email-error").textContent = "Skriv inn en gyldig e-postadresse.";
        isvalid = false;
    }

    // /^[0-9]{8}$/ is a regex (a pattern to check text), like in register.js. It means exactly 8 numbers.
    if (!/^[0-9]{8}$/.test(phone)) {
        document.querySelector("#phone-error").textContent = "Telefonnummeret må ha 8 siffer.";
        isvalid = false;
    }

    if (address === "") {
        document.querySelector("#address-error").textContent = "Skriv inn adressen din.";
        isvalid = false;
    }

    if (!/^[0-9]{4}$/.test(zip)) {
        document.querySelector("#zip-error").textContent = "Postnummeret må ha 4 siffer.";
        isvalid = false;
    }

    if (city === "") {
        document.querySelector("#city-error").textContent = "Skriv inn poststed.";
        isvalid = false;
    }

    if (cart.length === 0) {
        formMessage.textContent = "Handlekurven er tom.";
        isvalid = false;
    }

    if (!isvalid) {
        return;
    }

    // Empties the cart and sends you to the confirmation page
    localStorage.removeItem("cart");
    window.location.href = "../success/index.html";
});

// You have to be logged in to complete a purchase
if (!localStorage.getItem("token")) {
    form.innerHTML = `
    <div class="login-notice">
        <p>Du må være logget inn for å fullføre kjøpet.</p>
        <a href="../account/login.html" class="btn">Logg inn</a>
        </div>`;
}