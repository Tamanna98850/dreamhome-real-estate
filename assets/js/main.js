// Wait for the page to load before running scripts
document.addEventListener("DOMContentLoaded", () => {

    // Select DOM elements
    const propertyGrid = document.getElementById("property-grid");
    const favouritesBtn = document.getElementById("favourites-btn");
    const favouriteCount = document.querySelector(".favourite-count");
    const resultsCount = document.getElementById("results-count");
    const noResults = document.getElementById("no-results");
    const btnSearch = document.getElementById("btn-search");
    const btnClear = document.getElementById("btn-clear");
    const priceError = document.getElementById("price-error");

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
        if (propertyGrid) {
            renderProperties();
        } else {
            renderFavourites();
        }
    }

    // Format a price as currency
    function formatPrice(price) {
        return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: 0
        }).format(price);
    }

    // Create the HTML for one property card
    function createPropertyCard(property) {
        const favClass = isFavourite(property.id) ? "favourite-btn active" : "favourite-btn";
        return `
            <article class="property-card">
                <div class="card-image">
                    <img src="${property.image}" alt="${property.title}" loading="lazy">
                    <div class="card-badge">${property.type}</div>
                    <button class="${favClass}" aria-label="Toggle favourite" data-id="${property.id}">
                        <span class="heart">&#10084;</span>
                    </button>
                </div>
                <div class="card-content">
                    <h3 class="card-title">${property.title}</h3>
                    <div class="card-location">
                        <span class="location-icon">&#127968;</span>
                        <span>${property.location}</span>
                    </div>
                    <div class="card-details">
                        <span><strong>${property.bedrooms}</strong> Bed</span>
                        <span><strong>${property.bathrooms}</strong> Bath</span>
                        <span><strong>${property.area}</strong></span>
                    </div>
                    <div class="card-price">${formatPrice(property.price)}</div>
                    <button class="card-btn" data-id="${property.id}">View details</button>
                </div>
            </article>
        `;
    }

    // Render all property cards into the grid
    function renderProperties() {
        propertyGrid.innerHTML = properties.map(createPropertyCard).join("");

        // Update the results count to total properties and hide the no-results message
        if (resultsCount) resultsCount.textContent = properties.length;
        if (noResults) noResults.style.display = "none";

        // Add click listeners to favourite buttons
        document.querySelectorAll(".favourite-btn").forEach((button) => {
            button.addEventListener("click", (event) => {
                const id = parseInt(button.getAttribute("data-id"));
                toggleFavourite(id);
            });
        });

        // Add click listeners to View Details buttons
        document.querySelectorAll(".card-btn").forEach((button) => {
            button.addEventListener("click", () => {
                const id = button.getAttribute("data-id");
                window.location.href = `property-details.html?id=${id}`;
            });
        });
    }

    // Property Search and Filter System
    if (btnSearch) {
        const filterLocation = document.getElementById("filter-location");
        const filterType = document.getElementById("filter-type");
        const filterMinPrice = document.getElementById("filter-min-price");
        const filterMaxPrice = document.getElementById("filter-max-price");
        const filterBedrooms = document.getElementById("filter-bedrooms");

        // Apply all filters together and render matching properties
        function applyFilters() {
            // Clear any previous price error
            if (priceError) priceError.textContent = "";

            const location = filterLocation.value.toLowerCase().trim();
            const type = filterType.value;
            const minPriceRaw = filterMinPrice.value.trim();
            const maxPriceRaw = filterMaxPrice.value.trim();
            const bedrooms = filterBedrooms.value;

            // Validate min price is not negative
            if (minPriceRaw !== "") {
                const minPriceNum = parseInt(minPriceRaw);
                if (isNaN(minPriceNum) || minPriceNum < 0) {
                    if (priceError) priceError.textContent = "Minimum price cannot be negative.";
                    filterMinPrice.focus();
                    return;
                }
            }

            // Validate max price is not negative
            if (maxPriceRaw !== "") {
                const maxPriceNum = parseInt(maxPriceRaw);
                if (isNaN(maxPriceNum) || maxPriceNum < 0) {
                    if (priceError) priceError.textContent = "Maximum price cannot be negative.";
                    filterMaxPrice.focus();
                    return;
                }
            }

            // Validate min price is not greater than max price
            if (minPriceRaw !== "" && maxPriceRaw !== "") {
                const minPriceNum = parseInt(minPriceRaw);
                const maxPriceNum = parseInt(maxPriceRaw);
                if (minPriceNum > maxPriceNum) {
                    if (priceError) priceError.textContent = "Minimum price cannot be greater than maximum price.";
                    filterMinPrice.focus();
                    return;
                }
            }

            const minPrice = minPriceRaw !== "" ? parseInt(minPriceRaw) : null;
            const maxPrice = maxPriceRaw !== "" ? parseInt(maxPriceRaw) : null;

            const filtered = properties.filter((property) => {
                if (location && !property.location.toLowerCase().includes(location)) {
                    return false;
                }
                if (type && property.type !== type) {
                    return false;
                }
                if (minPrice !== null && property.price < minPrice) {
                    return false;
                }
                if (maxPrice !== null && property.price > maxPrice) {
                    return false;
                }
                if (bedrooms && property.bedrooms < parseInt(bedrooms)) {
                    return false;
                }
                return true;
            });

            renderFilteredProperties(filtered);
        }

        // Render filtered properties with count and no-results handling
        function renderFilteredProperties(filtered) {
            resultsCount.textContent = filtered.length;

            if (filtered.length === 0) {
                propertyGrid.innerHTML = "";
                noResults.style.display = "block";
                return;
            }

            noResults.style.display = "none";
            propertyGrid.innerHTML = filtered.map(createPropertyCard).join("");

            // Re-attach favourite button listeners
            document.querySelectorAll(".favourite-btn").forEach((button) => {
                button.addEventListener("click", (event) => {
                    const id = parseInt(button.getAttribute("data-id"));
                    toggleFavourite(id);
                });
            });

            // Re-attach View Details button listeners
            document.querySelectorAll(".card-btn").forEach((button) => {
                button.addEventListener("click", () => {
                    const id = button.getAttribute("data-id");
                    window.location.href = `property-details.html?id=${id}`;
                });
            });
        }

        // Search button click
        btnSearch.addEventListener("click", applyFilters);

        // Hero search form - populate filter location and trigger search
        const heroSearchForm = document.getElementById("search-form");
        const heroSearchInput = document.getElementById("search-input");
        if (heroSearchForm && heroSearchInput) {
            heroSearchForm.addEventListener("submit", (event) => {
                event.preventDefault();
                filterLocation.value = heroSearchInput.value;
                applyFilters();
            });
        }

        // Clear Filters button click
        btnClear.addEventListener("click", () => {
            filterLocation.value = "";
            filterType.value = "";
            filterMinPrice.value = "";
            filterMaxPrice.value = "";
            filterBedrooms.value = "";
            noResults.style.display = "none";
            renderProperties();
        });
    }

    // Render favourite properties on the Favourites page
    function renderFavourites() {
        const favouritesGrid = document.getElementById("favourites-grid");
        const favouritesTotal = document.getElementById("favourites-total");
        const favouritesEmpty = document.getElementById("favourites-empty");

        if (!favouritesGrid) return;

        const favouritedProperties = properties.filter((p) => isFavourite(p.id));

        favouritesTotal.textContent = favouritedProperties.length;

        if (favouritedProperties.length === 0) {
            favouritesGrid.innerHTML = "";
            favouritesEmpty.style.display = "block";
            return;
        }

        favouritesEmpty.style.display = "none";
        favouritesGrid.innerHTML = favouritedProperties.map(createPropertyCard).join("");

        // Re-attach favourite button listeners (toggle removes from favourites)
        document.querySelectorAll("#favourites-grid .favourite-btn").forEach((button) => {
            button.addEventListener("click", (event) => {
                const id = parseInt(button.getAttribute("data-id"));
                toggleFavourite(id);
                renderFavourites();
            });
        });

        // Re-attach View Details button listeners
        document.querySelectorAll("#favourites-grid .card-btn").forEach((button) => {
            button.addEventListener("click", () => {
                const id = button.getAttribute("data-id");
                window.location.href = `property-details.html?id=${id}`;
            });
        });
    }

    // Mobile menu toggle
    const navToggle = document.getElementById("nav-toggle");
    const navMenu = document.getElementById("nav-menu");

    if (navToggle && navMenu) {
        navToggle.addEventListener("click", () => {
            navMenu.classList.toggle("active");
            document.body.classList.toggle("menu-open");
        });
    }

    // Favourites button click - navigate to favourites page
    if (favouritesBtn) {
        favouritesBtn.addEventListener("click", () => {
            window.location.href = "favourites.html";
        });
    }

    // Initialise the page based on which page we are on
    updateFavouriteCount();

    if (propertyGrid) {
        renderProperties();
    }

    if (document.getElementById("favourites-grid")) {
        renderFavourites();
    }

});
