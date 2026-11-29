// Address to the Noroff API for registering 
const REGISTER_URL = "https://v2.api.noroff.dev/auth/register";

const form = document.querySelector("#register-form");

// Runs when the user clicks "Opprett konto"
form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const password = document.querySelector("#password").value;
    // REmoves old error messages
    document.querySelector("#name-error").textContent = "";
    document.querySelector("#email-error").textContent = "";
    document.querySelector("#password-error").textContent = "";

    let isValid = true;

    // Names: only letter, numbers and _
    if (!/^[A-Za-z0-9_]+$/.test(name)) {
        document.querySelector("#name-error").textContent = "Navnet kan bare ha bokstaver, tall og understrek (_).";
        isValid = false;
    }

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
    message.textContent = "Oppretter konto ...";
    message.className = "";

    try {
        const response = await fetch(REGISTER_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, password }),
        });
        const result = await response.json();

        if (response.ok) {
            message.textContent = "Kontoen er opprettet! Du kan nå logge inn.";
            message.className = "success-text";
            form.reset();
        } else {
            message.textContent = result.errors[0].message;
            message.className = "error-text";
        }
    } catch (error) {
        message.textContent = "Noe gikk galt. Prøv igjen senere.";
        message.className = "error-text";
    }
});

