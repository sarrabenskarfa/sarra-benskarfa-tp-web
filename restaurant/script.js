
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    menuBtn.textContent =
        navLinks.classList.contains("active") ? "✕" : "☰";
});

const links = document.querySelectorAll("#navLinks a");

links.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuBtn.textContent = "☰";
    });
});

const reservationForm = document.getElementById("reservationForm");

reservationForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("clientName").value.trim();
    const date = document.getElementById("date").value;
    const persons = Number(document.getElementById("persons").value);

    const message = document.getElementById("reservationMessage");

    if (!name || !date || !persons || persons < 1 || persons > 20) {
        message.textContent = "Veuillez vérifier vos informations.";
        return;
    }

    if (date < new Date().toLocaleDateString("en-CA")) {
        message.textContent = "Veuillez choisir une date future.";
        return;
    }

    message.textContent =
        "Merci " + name + " ! Votre demande de réservation est validée.";

    reservationForm.reset();
});
