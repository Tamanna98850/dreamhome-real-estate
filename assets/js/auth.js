// Wait for the page to load before running scripts
document.addEventListener("DOMContentLoaded", () => {

    // Select DOM elements
    const loginForm = document.getElementById("login-form");
    const signupForm = document.getElementById("signup-form");
    const authSuccess = document.getElementById("auth-success");

    // Validate email format
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Show an error message for a field
    function showError(inputId, errorId, message) {
        const input = document.getElementById(inputId);
        const error = document.getElementById(errorId);
        if (input) input.classList.add("error");
        if (error) error.textContent = message;
    }

    // Clear an error message for a field
    function clearError(inputId, errorId) {
        const input = document.getElementById(inputId);
        const error = document.getElementById(errorId);
        if (input) input.classList.remove("error");
        if (error) error.textContent = "";
    }

    // Clear all errors in a form
    function clearAllErrors(formId) {
        const form = document.getElementById(formId);
        if (!form) return;
        form.querySelectorAll(".form-input").forEach((input) => {
            input.classList.remove("error");
        });
        form.querySelectorAll(".form-error").forEach((span) => {
            span.textContent = "";
        });
    }

    // Show the success message and hide the form
    function showSuccess() {
        const form = loginForm || signupForm;
        if (form) form.style.display = "none";
        if (authSuccess) authSuccess.style.display = "flex";
    }

    // Handle login form validation
    if (loginForm) {
        loginForm.addEventListener("submit", (event) => {
            event.preventDefault();
            clearAllErrors("login-form");

            const email = document.getElementById("login-email").value.trim();
            const password = document.getElementById("login-password").value.trim();

            let isValid = true;

            // Validate email
            if (email === "") {
                showError("login-email", "login-email-error", "Please enter your email address.");
                isValid = false;
            } else if (!isValidEmail(email)) {
                showError("login-email", "login-email-error", "Please enter a valid email address.");
                isValid = false;
            }

            // Validate password
            if (password === "") {
                showError("login-password", "login-password-error", "Please enter your password.");
                isValid = false;
            } else if (password.length < 6) {
                showError("login-password", "login-password-error", "Password must be at least 6 characters.");
                isValid = false;
            }

            if (isValid) {
                showSuccess();
                // Redirect to homepage after a short delay (demo only)
                setTimeout(() => {
                    window.location.href = "index.html";
                }, 2000);
            }
        });
    }

    // Handle signup form validation
    if (signupForm) {
        signupForm.addEventListener("submit", (event) => {
            event.preventDefault();
            clearAllErrors("signup-form");

            const name = document.getElementById("signup-name").value.trim();
            const email = document.getElementById("signup-email").value.trim();
            const phone = document.getElementById("signup-phone").value.trim();
            const password = document.getElementById("signup-password").value.trim();
            const confirmPassword = document.getElementById("signup-confirm-password").value.trim();

            let isValid = true;

            // Validate name
            if (name === "") {
                showError("signup-name", "signup-name-error", "Please enter your full name.");
                isValid = false;
            } else if (name.length < 2) {
                showError("signup-name", "signup-name-error", "Name must be at least 2 characters.");
                isValid = false;
            }

            // Validate email
            if (email === "") {
                showError("signup-email", "signup-email-error", "Please enter your email address.");
                isValid = false;
            } else if (!isValidEmail(email)) {
                showError("signup-email", "signup-email-error", "Please enter a valid email address.");
                isValid = false;
            }

            // Validate phone
            if (phone === "") {
                showError("signup-phone", "signup-phone-error", "Please enter your phone number.");
                isValid = false;
            } else if (!/^\d{10}$/.test(phone)) {
                showError("signup-phone", "signup-phone-error", "Please enter a valid 10-digit phone number.");
                isValid = false;
            }

            // Validate password
            if (password === "") {
                showError("signup-password", "signup-password-error", "Please create a password.");
                isValid = false;
            } else if (password.length < 6) {
                showError("signup-password", "signup-password-error", "Password must be at least 6 characters.");
                isValid = false;
            }

            // Validate confirm password
            if (confirmPassword === "") {
                showError("signup-confirm-password", "signup-confirm-password-error", "Please confirm your password.");
                isValid = false;
            } else if (password !== confirmPassword) {
                showError("signup-confirm-password", "signup-confirm-password-error", "Passwords do not match.");
                isValid = false;
            }

            if (isValid) {
                showSuccess();
            }
        });
    }

    // Show/Hide Password toggle (works on both pages)
    document.querySelectorAll(".toggle-password").forEach((btn) => {
        btn.addEventListener("click", () => {
            const targetId = btn.getAttribute("data-target");
            const input = document.getElementById(targetId);
            if (!input) return;
            if (input.type === "password") {
                input.type = "text";
                btn.textContent = "Hide";
            } else {
                input.type = "password";
                btn.textContent = "Show";
            }
        });
    });

    // Mobile menu toggle
    const navToggle = document.getElementById("nav-toggle");
    const navMenu = document.getElementById("nav-menu");
    if (navToggle && navMenu) {
        navToggle.addEventListener("click", () => {
            navMenu.classList.toggle("active");
            document.body.classList.toggle("menu-open");
        });
    }

    // Favourites count in navbar
    const favouriteCount = document.querySelector(".favourite-count");
    if (favouriteCount) {
        const favourites = JSON.parse(localStorage.getItem("dreamhome_favourites")) || [];
        favouriteCount.textContent = favourites.length;
    }

    // Favourites button click - navigate to favourites page
    const favouritesBtn = document.getElementById("favourites-btn");
    if (favouritesBtn) {
        favouritesBtn.addEventListener("click", () => {
            window.location.href = "favourites.html";
        });
    }

});
