// Address to Noroff API
const API_URL = "https://v2.api.noroff.dev/online-shop";

// Read the product id from the link (after ?id=)
const params = new URLSearchParams(window.location.search);
const id = params.get("id");

//Gets the product from the API 
async function getProduct() {
    const container = document.querySelector("#product-details"); // find the right box //
    container.innerHTML = `<p class="loading">Laster produktet ...</p>`; //Shows loading text until the product is ready //
    try {
        const response = await fetch(`${API_URL}/${id}`);
        const result = await response.json();
        const product = result.data;

        // Shows the old price too if the product is on sale
        let priceHTML = `<p class="price">${product.price} kr</p>`;
        if (product.discountedPrice < product.price) {
            priceHTML = `<p
            class="price">${product.discountedPrice} kr <span 
            class="old-price">${product.price} kr</span></p>`;
        }
        // Shows the rating as stars (rounded to a whole number)
        const stars = Math.round(product.rating);
        const starsHTML = `<p
        class="rating">${"★".repeat(stars)}${"☆".repeat(5 - stars)} (${product.rating})</p>`;

        // Small label for each tag
        let tagsHTML = "";
        for (const tag of product.tags) {
            tagsHTML += `<span class="tag">${tag}</span>`;
        }

                // Shows the cart button when logged in, or a login message when logged out
        let cartButtonHTML = `<p class="help-text">
        <a href="../account/login.html">Logg inn</a> for å legge i handlekurven</p>`;
        if (localStorage.getItem("token")) {
            cartButtonHTML = `<button class="btn" id="add-to-cart">Legg i handlekurv </button>`;
        }

        // Shows reviews, or a message
        let reviewsHTML = `<p>Ingen anmeldelser ennå.</p>`;
        if (product.reviews.length > 0) {
            reviewsHTML = "";
            for (const review of product.reviews) {
                reviewsHTML += `
                <article class="review">
                    <h3>${review.username}</h3>
                    <p
            class="rating">${"★".repeat(review.rating)}${"☆".repeat(5 - review.rating)}
            </p>
            <p>${review.description}</p>

                </article>
                `;
            }
        }

        container.innerHTML = `
    <img src="${product.image.url}" alt="${product.title}">
    <div class="product-info">
        <h1>${product.title}</h1>
        ${starsHTML}
        ${priceHTML}
        <p>${product.description}</p>
        <div class="tags">${tagsHTML}</div>
        ${cartButtonHTML}
    <button class="btn btn-secondary" id="share-btn">Del
    produktet</button>

    <p class="help-text" id="share-message" aria-live="polite"></p>
    </div>

        <section class="reviews">
            <h2>Anmeldelser</h2>
            ${reviewsHTML}
        </section>
        `;

        // Copies the link to the product when the share button is clicked
        const shareButton = document.querySelector("#share-btn");
        const shareMessage = document.querySelector("#share-message");
        shareButton.addEventListener("click", async () => {
            await navigator.clipboard.writeText(window.location.href);
            shareMessage.textContent = "Lenke kopiert!";
        });

        // Adds the product to the cart when you click the button
        const cartButton = document.querySelector("#add-to-cart");
        if (cartButton) {
            cartButton.addEventListener("click", () => {
                const cart = JSON.parse(localStorage.getItem("cart")) || [];
                const existing = cart.find((item) => item.id === product.id);
                if (existing) {
                    existing.quantity += 1;
                } else {
                    cart.push({
                        id: product.id, title: product.title, price:
                            product.discountedPrice, image: product.image.url, quantity: 1
                    });
                }
                localStorage.setItem("cart", JSON.stringify(cart));
                cartButton.textContent = "Lagt i handlekurven!";
                updateCartCount();
            });
        }


    } catch (error) {
        container.innerHTML = `<p class="error-text">Noe gikk galt. Vi klarte ikke å hente produktet. Prøv igjen senere.</p>`;
    }
}

getProduct();
