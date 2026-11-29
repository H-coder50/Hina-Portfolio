
// ========== MOBILE NAVIGATION ==========

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

// Open and close mobile menu
menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("show");

    const isOpen = navLinks.classList.contains("show");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});

// Close menu after clicking a navigation link
document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});


// ========== DYNAMIC COPYRIGHT YEAR ==========

const year = document.getElementById("year");

year.textContent = new Date().getFullYear();


// ========== CONTACT FORM ==========

const contactForm = document.getElementById("contact-form");

const formNote = document.getElementById("form-note");

contactForm.addEventListener("submit", function(event) {

    // Stop default form submission
    event.preventDefault();

    // Get user input values
    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();

    // Create email content
    const subject = encodeURIComponent("Portfolio Contact - " + name);

    const body = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\n\nMessage:\n" + message
    );

    // Open default email application
    const mailtoLink =
        "mailto:hinaashar2020@gmail.com?subject=" +
        subject + "&body=" + body;

    formNote.textContent = "Opening your email application...";

    window.location.href = mailtoLink;

});
