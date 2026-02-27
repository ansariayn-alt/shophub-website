document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    const product = getProductById(productId);
    if (!product) return;

    // Elements
    const mainImage = document.getElementById('mainProductImage');
    const thumbnailContainer = document.getElementById('thumbnailImages');
    const productTitle = document.getElementById('productTitle');
    const productCategory = document.getElementById('productCategory');
    const productPrice = document.getElementById('productPrice');
    const originalPrice = document.getElementById('originalPrice');
    const discountBadge = document.getElementById('discountBadge');
    const productDescription = document.getElementById('productDescription');
    const productFeatures = document.getElementById('productFeatures');
    const stockStatus = document.getElementById('stockStatus');
    const breadcrumbProduct = document.getElementById('breadcrumbProduct');
    const productStars = document.getElementById('productStars');
    const ratingCount = document.getElementById('ratingCount');

    const addToCartBtn = document.getElementById('addToCartBtn');
    const buyNowBtn = document.getElementById('buyNowBtn');
    const wishlistBtn = document.getElementById('wishlistBtn');
    const quantityInput = document.getElementById('quantityInput');
    const decreaseQty = document.getElementById('decreaseQty');
    const increaseQty = document.getElementById('increaseQty');

    const relatedProductsContainer = document.getElementById('relatedProducts');

    // Breadcrumb & Info
    breadcrumbProduct.textContent = product.name;
    productTitle.textContent = product.name;
    productCategory.textContent = product.category;
    productDescription.textContent = product.description;

    // Features
    productFeatures.innerHTML = '';
    product.features.forEach(feature => {
        const li = document.createElement('li');
        li.textContent = feature;
        productFeatures.appendChild(li);
    });

    // Stock
    stockStatus.textContent = product.inStock ? 'In Stock' : 'Out of Stock';
    stockStatus.classList.toggle('out-of-stock', !product.inStock);

    // Rating
    productStars.innerHTML = generateStars(product.rating);
    ratingCount.textContent = `(${product.reviews} reviews)`;

    // Price & discount
    productPrice.textContent = `₹${product.price.toLocaleString()}`;
    if (product.originalPrice) {
        originalPrice.textContent = `₹${product.originalPrice.toLocaleString()}`;
        const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
        discountBadge.textContent = `${discount}% OFF`;
    } else {
        originalPrice.textContent = '';
        discountBadge.textContent = '';
    }

    // Image Gallery
    let currentImageIndex = 0;
    function updateMainImage() {
        mainImage.src = product.images[currentImageIndex];
        document.querySelectorAll('.thumbnail-images img').forEach((img, idx) => {
            img.classList.toggle('active', idx === currentImageIndex);
        });
    }

    product.images.forEach((src, idx) => {
        const thumb = document.createElement('img');
        thumb.src = src;
        thumb.classList.toggle('active', idx === 0);
        thumb.addEventListener('click', () => {
            currentImageIndex = idx;
            updateMainImage();
        });
        thumbnailContainer.appendChild(thumb);
    });
    updateMainImage();

    // Prev/Next buttons
    const prevImage = document.getElementById('prevImage');
    const nextImage = document.getElementById('nextImage');
    if(prevImage && nextImage){
        prevImage.addEventListener('click', () => {
            currentImageIndex = (currentImageIndex - 1 + product.images.length) % product.images.length;
            updateMainImage();
        });
        nextImage.addEventListener('click', () => {
            currentImageIndex = (currentImageIndex + 1) % product.images.length;
            updateMainImage();
        });
    }

    // Quantity buttons
    if(decreaseQty && increaseQty && quantityInput){
        decreaseQty.addEventListener('click', () => {
            quantityInput.value = Math.max(1, parseInt(quantityInput.value) - 1);
        });
        increaseQty.addEventListener('click', () => {
            quantityInput.value = Math.min(10, parseInt(quantityInput.value) + 1);
        });
    }

    // Add to Cart
    if(addToCartBtn){
        addToCartBtn.addEventListener('click', () => {
            cart.addItem(product, Number(quantityInput.value));
            showToast('Added to cart!');
        });
    }

    // Buy Now
    if(buyNowBtn){
        buyNowBtn.addEventListener('click', () => {
            cart.addItem(product, Number(quantityInput.value));
            window.location.href = 'cart.html';
        });
    }

    // Wishlist
    if(wishlistBtn){
        wishlistBtn.addEventListener('click', () => {
            const icon = wishlistBtn.querySelector('i');
            if(icon.classList.contains('far')){
                icon.classList.remove('far');
                icon.classList.add('fas');
                showToast('Added to wishlist!');
            } else {
                icon.classList.remove('fas');
                icon.classList.add('far');
                showToast('Removed from wishlist');
            }
        });
    }

    // Related Products
    relatedProductsContainer.innerHTML = '';
    const relatedProducts = getRelatedProducts(product.id, product.category);
    relatedProducts.forEach(prod => {
        const card = createProductCard(prod);
        relatedProductsContainer.appendChild(card);
    });

    // Helper functions
    function generateStars(rating){
        let stars = '';
        const full = Math.floor(rating);
        const half = rating % 1 !== 0;
        for(let i=0;i<full;i++) stars += '<i class="fas fa-star"></i>';
        if(half) stars += '<i class="fas fa-star-half-alt"></i>';
        for(let i=0;i<5-Math.ceil(rating);i++) stars += '<i class="far fa-star"></i>';
        return stars;
    }

    function createProductCard(product){
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                <button class="product-wishlist" onclick="toggleWishlist(${product.id})">
                    <i class="far fa-heart"></i>
                </button>
            </div>
            <div class="product-details">
                <h3>${product.name}</h3>
                <div>${generateStars(product.rating)} (${product.reviews})</div>
                <div>₹${product.price.toLocaleString()}</div>
                <button class="add-to-cart" onclick="addToCartFromCard(${product.id})">Add to Cart</button>
            </div>
        `;
        card.addEventListener('click', e => {
            if(!e.target.closest('button')){
                window.location.href = `product-details.html?id=${product.id}`;
            }
        });
        return card;
    }

    function showToast(message){
        const toast = document.getElementById('toast');
        const toastMessage = document.getElementById('toastMessage');
        toastMessage.textContent = message;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 2000);
    }
});
