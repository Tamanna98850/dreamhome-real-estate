// Wait for the page to load before running scripts
document.addEventListener("DOMContentLoaded", () => {

    // Select DOM elements
    const navbar = document.getElementById("navbar");
    const navToggle = document.getElementById("nav-toggle");
    const navMenu = document.getElementById("nav-menu");
    const favouritesBtn = document.getElementById("favourites-btn");
    const favouriteCount = document.querySelector(".favourite-count");

    // Load favourites from localStorage (or start with an empty array)
    let favourites = JSON.parse(localStorage.getItem("dreamhome_favourites")) || [];

    // Update the favourite counter in the navigation bar
    function updateFavouriteCount() {
        if (favouriteCount) {
            favouriteCount.textContent = favourites.length;
        }
    }

    // Check if a property is favourited by its ID
    function isFavourite(id) {
        return favourites.includes(id);
    }

    // Toggle a property in and out of favourites
    function toggleFavourite(id) {
        if (isFavourite(id)) {
            favourites = favourites.filter((favId) => favId !== id);
        } else {
            favourites.push(id);
        }
        localStorage.setItem("dreamhome_favourites", JSON.stringify(favourites));
        updateFavouriteCount();
    }

    // Add a shadow to the navbar when the page is scrolled down
    window.addEventListener("scroll", () => {
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.style.boxShadow = "0 4px 20px rgba(15, 23, 42, 0.08)";
            } else {
                navbar.style.boxShadow = "none";
            }
        }
    });

    // Toggle mobile navigation menu
    if (navToggle && navMenu) {
        navToggle.addEventListener("click", () => {
            navMenu.classList.toggle("active");
            document.body.classList.toggle("menu-open");
        });
    }

    // Close mobile menu when a link is clicked
    document.querySelectorAll(".nav-link").forEach((link) => {
        link.addEventListener("click", () => {
            if (navMenu) {
                navMenu.classList.remove("active");
                document.body.classList.remove("menu-open");
            }
        });
    });

    // Favourites button click - navigate to favourites page
    if (favouritesBtn) {
        favouritesBtn.addEventListener("click", () => {
            window.location.href = "favourites.html";
        });
    }

    /* ============ Contact Form Validation ============ */

    const contactForm = document.getElementById("contact-form");
    const formSuccess = document.getElementById("form-success");
    const resetFormBtn = document.getElementById("reset-form-btn");

    // Form fields and their error elements
    const fields = {
        name: { id: "name", errorId: "name-error" },
        email: { id: "email", errorId: "email-error" },
        subject: { id: "subject", errorId: "subject-error" },
        message: { id: "message", errorId: "message-error" }
    };

    // Clear all error messages
    function clearErrors() {
        Object.values(fields).forEach((field) => {
            const input = document.getElementById(field.id);
            const error = document.getElementById(field.errorId);
            if (input) input.classList.remove("error");
            if (error) error.textContent = "";
        });
    }

    // Show an error message for a specific field
    function showError(fieldId, errorId, message) {
        const input = document.getElementById(fieldId);
        const error = document.getElementById(errorId);
        if (input) input.classList.add("error");
        if (error) error.textContent = message;
    }

    // Validate email format
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Validate the entire form
    function validateForm() {
        clearErrors();
        let isValid = true;

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        // Validate Name
        if (name === "") {
            showError("name", "name-error", "Please enter your full name.");
            isValid = false;
        } else if (name.length < 2) {
            showError("name", "name-error", "Name must be at least 2 characters.");
            isValid = false;
        }

        // Validate Email
        if (email === "") {
            showError("email", "email-error", "Please enter your email address.");
            isValid = false;
        } else if (!isValidEmail(email)) {
            showError("email", "email-error", "Please enter a valid email address.");
            isValid = false;
        }

        // Validate Subject
        if (subject === "") {
            showError("subject", "subject-error", "Please enter a subject.");
            isValid = false;
        } else if (subject.length < 3) {
            showError("subject", "subject-error", "Subject must be at least 3 characters.");
            isValid = false;
        }

        // Validate Message
        if (message === "") {
            showError("message", "message-error", "Please enter your message.");
            isValid = false;
        } else if (message.length < 10) {
            showError("message", "message-error", "Message must be at least 10 characters.");
            isValid = false;
        }

        return isValid;
    }

    // Handle form submission
    if (contactForm) {
        contactForm.addEventListener("submit", (event) => {
            event.preventDefault();

            if (validateForm()) {
                // Hide the form and show the success message
                contactForm.style.display = "none";
                if (formSuccess) {
                    formSuccess.style.display = "flex";
                }
            }
        });
    }

    // Reset the form when "Send another message" is clicked
    if (resetFormBtn && formSuccess && contactForm) {
        resetFormBtn.addEventListener("click", () => {
            contactForm.reset();
            clearErrors();
            contactForm.style.display = "block";
            formSuccess.style.display = "none";
        });
    }

});
