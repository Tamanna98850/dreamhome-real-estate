// Wait for the page to load before running scripts
document.addEventListener("DOMContentLoaded", () => {

    // Select DOM elements
    const detailsError = document.getElementById("details-error");
    const detailsContent = document.getElementById("details-content");
    const favouriteCount = document.querySelector(".favourite-count");
    const navToggle = document.getElementById("nav-toggle");
    const navMenu = document.getElementById("nav-menu");
    const favouritesBtn = document.getElementById("favourites-btn");

    // Mobile menu toggle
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
        updateDetailFavouriteButton(parseInt(id));
    }

    // Update the favourite button state on the details page
    function updateDetailFavouriteButton(id) {
        const btn = document.getElementById("detail-favourite-btn");
        if (!btn) return;
        if (isFavourite(id)) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    }

    // Format a number as US currency
    function formatPrice(price) {
        return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: 0
        }).format(price);
    }

    // Read the property ID from the URL query string
    const urlParams = new URLSearchParams(window.location.search);
    const propertyId = parseInt(urlParams.get("id"));

    // Find the property in the data array by ID
    const property = properties.find((p) => p.id === propertyId);

    // If the property ID is invalid or not found, show the error message
    if (!property) {
        detailsError.style.display = "block";
        detailsContent.style.display = "none";
        updateFavouriteCount();
        return;
    }

    // Property found: populate the details page with property information
    document.getElementById("details-image").src = property.image;
    document.getElementById("details-image").alt = property.title;
    document.getElementById("details-type").textContent = property.type;
    document.getElementById("details-title").textContent = property.title;
    document.getElementById("details-location").textContent = property.location;
    document.getElementById("details-price").textContent = formatPrice(property.price);
    document.getElementById("details-bedrooms").textContent = property.bedrooms;
    document.getElementById("details-bathrooms").textContent = property.bathrooms;
    document.getElementById("details-area").textContent = property.area;
    document.getElementById("details-description").textContent = property.description;

    // Set page title
    document.title = `${property.title} – DreamHome`;

    // Show the details content and hide the error
    detailsError.style.display = "none";
    detailsContent.style.display = "block";

    // Add click listener to the favourite button on the details page
    const detailFavouriteBtn = document.getElementById("detail-favourite-btn");
    if (detailFavouriteBtn) {
        detailFavouriteBtn.addEventListener("click", () => {
            toggleFavourite(property.id);
        });
    }

    // Share property button
    const detailShareBtn = document.getElementById("detail-share-btn");
    if (detailShareBtn) {
        detailShareBtn.addEventListener("click", async () => {
            const shareUrl = `${window.location.origin}${window.location.pathname}?id=${property.id}`;
            try {
                if (navigator.share) {
                    await navigator.share({
                        title: property.title,
                        text: property.description,
                        url: shareUrl
                    });
                } else {
                    await navigator.clipboard.writeText(shareUrl);
                    const originalText = detailShareBtn.textContent;
                    detailShareBtn.textContent = "Link copied!";
                    setTimeout(() => {
                        detailShareBtn.textContent = originalText;
                    }, 2000);
                }
            } catch (err) {
                console.error("Share failed:", err);
            }
        });
    }

    // Initialise favourite button state
    updateDetailFavouriteButton(property.id);
    updateFavouriteCount();

});
