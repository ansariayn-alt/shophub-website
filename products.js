document.addEventListener("DOMContentLoaded", () => {
    const productsGrid = document.getElementById("productsGrid");
    const productsCount = document.getElementById("productsCount");
    const noProducts = document.getElementById("noProducts");

    const categoryFilters = document.querySelectorAll("#categoryFilters input[type=checkbox]");
    const ratingFilters = document.querySelectorAll("#ratingFilters input[type=radio]");
    const minPriceInput = document.getElementById("minPrice");
    const maxPriceInput = document.getElementById("maxPrice");
    const applyPriceBtn = document.getElementById("applyPriceFilter");
    const clearFiltersBtn = document.getElementById("clearFilters");
    const sortSelect = document.getElementById("sortSelect");

    function formatPrice(price) {
        return "₹" + price.toLocaleString("en-IN");
    }

    function renderProducts(list) {
        productsGrid.innerHTML = "";
        if (!list.length) {
            noProducts.style.display = "block";
            productsCount.textContent = "0";
            return;
        }
        noProducts.style.display = "none";
        productsCount.textContent = list.length;

        list.forEach(product => {
            const card = document.createElement("div");
            card.className = "product-card";
            card.innerHTML = `
                <a href="product-details.html?id=${product.id}" class="product-link">
                    <div class="product-image">
                        <img src="${product.image}" alt="${product.name}">
                        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
                    </div>
                    <div class="product-info">
                        <h3 class="product-name">${product.name}</h3>
                        <div class="product-price">
                            <span class="price">${formatPrice(product.price)}</span>
                            ${product.originalPrice ? `<span class="original-price">${formatPrice(product.originalPrice)}</span>` : ""}
                        </div>
                        <div class="product-rating">
                            ${"★".repeat(Math.floor(product.rating)) + "☆".repeat(5 - Math.floor(product.rating))}
                            <span class="reviews">(${product.reviews})</span>
                        </div>
                    </div>
                </a>
            `;
            productsGrid.appendChild(card);
        });
    }

    function getSelectedFilters() {
        let selectedCategories = Array.from(categoryFilters)
            .filter(c => c.checked)
            .map(c => c.value);

        // If "all" is selected, ignore other categories
        if (selectedCategories.includes("all")) selectedCategories = ["all"];

        let selectedRating = parseFloat(Array.from(ratingFilters)
            .find(r => r.checked).value);

        let minPrice = parseInt(minPriceInput.value) || 0;
        let maxPrice = parseInt(maxPriceInput.value) || Infinity;

        return { selectedCategories, selectedRating, minPrice, maxPrice };
    }

    function applyFilters() {
        let { selectedCategories, selectedRating, minPrice, maxPrice } = getSelectedFilters();

        let filtered = products.filter(product => {
            // Category filter
            if (!selectedCategories.includes("all") && !selectedCategories.includes(product.category)) return false;

            // Rating filter
            if (selectedRating > 0 && product.rating < selectedRating) return false;

            // Price filter
            if (product.price < minPrice || product.price > maxPrice) return false;

            return true;
        });

        // Sorting
        switch (sortSelect.value) {
            case "price-low":
                filtered.sort((a, b) => a.price - b.price);
                break;
            case "price-high":
                filtered.sort((a, b) => b.price - a.price);
                break;
            case "rating":
                filtered.sort((a, b) => b.rating - a.rating);
                break;
            case "name":
                filtered.sort((a, b) => a.name.localeCompare(b.name));
                break;
        }

        renderProducts(filtered);
    }

    // Event listeners
    categoryFilters.forEach(c => c.addEventListener("change", applyFilters));
    ratingFilters.forEach(r => r.addEventListener("change", applyFilters));
    applyPriceBtn.addEventListener("click", applyFilters);
    sortSelect.addEventListener("change", applyFilters);
    clearFiltersBtn.addEventListener("click", () => {
        categoryFilters.forEach(c => c.checked = c.value === "all");
        ratingFilters[0].checked = true;
        minPriceInput.value = 0;
        maxPriceInput.value = 100000;
        sortSelect.value = "featured";
        applyFilters();
    });

    // Initial load
    applyFilters();
});




