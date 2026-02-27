document.addEventListener('DOMContentLoaded', function () {
    const container = document.getElementById('featuredProducts');
    if (!container) return;
    if (typeof getFeaturedProducts !== 'function') {
        console.error('getFeaturedProducts function missing!');
        return;
    }

    const products = getFeaturedProducts();
    container.innerHTML = '';

    products.forEach((product, idx) => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.style.animationDelay = `${idx * 0.1}s`;

        const discount = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;

        card.innerHTML = `
            <div class="product-image">
                <img src="${product.images?.[0] || product.image || ''}" alt="${product.name}">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
            </div>
            <div class="product-details">
                <div class="product-category">${product.category || ''}</div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price-row">
                    <span>₹${product.price.toLocaleString()}</span>
                    ${product.originalPrice ? `<span class="original-price">₹${product.originalPrice.toLocaleString()}</span>` : ''}
                    ${discount > 0 ? `<span class="discount-badge">${discount}% OFF</span>` : ''}
                </div>
                <button class="add-to-cart">Add to Cart</button>
            </div>
        `;

        // Add event listener to Add to Cart button
        const btn = card.querySelector('.add-to-cart');
        btn.addEventListener('click', e => {
            e.stopPropagation();
            if (window.cart && typeof window.cart.addItem === 'function') {
                window.cart.addItem(product, 1);
            } else {
                console.error('Cart object or addItem function not found');
            }
        });

        card.addEventListener('click', e => {
            if (!e.target.closest('button')) {
                window.location.href = `product-details.html?id=${product.id}`;
            }
        });

        container.appendChild(card);
    });
});