// Address to the Noroff API for login 
const LOGIN_URL = "https://v2.api.noroff.dev/auth/login";

const form = document.querySelector("#login-form");

// Runs when the user clicks "Logg inn"
form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = document.querySelector("#email").value.trim();
    const password = document.querySelector("#password").value;
    // REmoves old error messages
    document.querySelector("#email-error").textContent = "";
    document.querySelector("#password-error").textContent = "";

    let isValid = true;

    if (!email.endsWith("@stud.noroff.no")) {
        document.querySelector("#email-error").textContent = "E-posten må slutte på @stud.noroff.no.";
        isValid = false;
    }

    if (password.length < 8) {
        document.querySelector("#password-error").textContent = "Passordet må ha minst 8 tegn.";
        isValid = false;
    }

    // Stopps here if something is wrong
    if (!isValid) {
        return;
    }

    //Send the form to the API
    const message = document.querySelector("#form-message");
    message.textContent = "Logger inn ...";
    message.className = "";

    try {
        const response = await fetch(LOGIN_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        });
        const result = await response.json();

        if (response.ok) {
            localStorage.setItem("token", result.data.accessToken);
            localStorage.setItem("name", result.data.name);
            window.location.href = "../index.html";
        } else {
            message.textContent = result.errors[0].message;
            message.className = "error-text";
        }
    } catch (error) {
        message.textContent = "Noe gikk galt. Prøv igjen senere.";
        message.className = "error-text";
    }
});

