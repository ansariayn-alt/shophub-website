// ===================================
// cart.js - ShopHub (PRODUCTION v3.0)
// Fully Persistent | Checkout Safe | Optimized
// ===================================

"use strict";

/* ===================================
   CONSTANTS
=================================== */

const CART_STORAGE_KEY = "shophub_cart_v3";
const DISCOUNT_STORAGE_KEY = "shophub_discount_v3";
const MAX_QTY = 10;
const FREE_SHIPPING_THRESHOLD = 5000;
const SHIPPING_CHARGE = 50;

/* ===================================
   SAFE HELPERS
=================================== */

function safeJSONParse(value, fallback) {
    try {
        const parsed = JSON.parse(value);
        return Array.isArray(parsed) ? parsed : fallback;
    } catch {
        return fallback;
    }
}

function sanitizeNumber(value, fallback = 0) {
    const num = Number(value);
    return isNaN(num) ? fallback : num;
}

function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
}

/* ===================================
   GLOBAL CART OBJECT
=================================== */

window.cart = {

    items: safeJSONParse(localStorage.getItem(CART_STORAGE_KEY), []),
    discountValue: sanitizeNumber(localStorage.getItem(DISCOUNT_STORAGE_KEY), 0),

    /* -----------------------------------
       NORMALIZE ITEMS (IMPORTANT FIX)
    ----------------------------------- */
    normalize() {
        this.items = this.items
            .filter(item => item && item.product && item.product.id)
            .map(item => ({
                id: item.product.id,
                product: {
                    id: item.product.id,
                    name: item.product.name || "Unnamed Product",
                    price: sanitizeNumber(item.product.price),
                    images: Array.isArray(item.product.images) ? item.product.images : []
                },
                quantity: clamp(sanitizeNumber(item.quantity, 1), 1, MAX_QTY)
            }));

        this.persist();
    },

    /* -----------------------------------
       GET ITEMS (CHECKOUT SAFE)
    ----------------------------------- */
    getItems() {
        return this.items.map(item => ({
            id: item.product.id,
            name: item.product.name,
            price: sanitizeNumber(item.product.price),
            quantity: item.quantity,
            image: item.product.images?.[0] || ""
        }));
    },

    /* -----------------------------------
       ADD ITEM
    ----------------------------------- */
    addItem(product, qty = 1) {

        if (!product || !product.id) return;

        const quantity = clamp(sanitizeNumber(qty, 1), 1, MAX_QTY);
        const existing = this.items.find(i => i.product.id === product.id);

        if (existing) {
            existing.quantity = clamp(existing.quantity + quantity, 1, MAX_QTY);
        } else {
            this.items.push({
                id: product.id,
                product: {
                    id: product.id,
                    name: product.name,
                    price: sanitizeNumber(product.price),
                    images: product.images || []
                },
                quantity: quantity
            });
        }

        this.persist();
        this.updateCount();
        renderCartItems();
        showToast(`Added ${product.name} (x${quantity})`);
    },

    /* -----------------------------------
       REMOVE ITEM
    ----------------------------------- */
    removeItem(id) {

        this.items = this.items.filter(i => i.product.id !== id);

        this.persist();
        this.updateCount();
        renderCartItems();
        showToast("Item removed");
    },

    /* -----------------------------------
       UPDATE QUANTITY
    ----------------------------------- */
    updateQuantity(id, qty) {

        const item = this.items.find(i => i.product.id === id);
        if (!item) return;

        item.quantity = clamp(sanitizeNumber(qty, 1), 1, MAX_QTY);

        this.persist();
        renderCartItems();
        this.updateCount();
    },

    /* -----------------------------------
       CLEAR CART
    ----------------------------------- */
    clearCart() {
        this.items = [];
        this.discountValue = 0;
        localStorage.removeItem(CART_STORAGE_KEY);
        localStorage.removeItem(DISCOUNT_STORAGE_KEY);
        this.updateCount();
        renderCartItems();
    },

    /* -----------------------------------
       CALCULATIONS
    ----------------------------------- */
    calculateSubtotal() {
        return this.items.reduce((sum, item) => {
            return sum + (sanitizeNumber(item.product.price) * item.quantity);
        }, 0);
    },

    calculateShipping(subtotal) {
        if (subtotal === 0) return 0;
        return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_CHARGE;
    },

    calculateTotal() {
        const subtotal = this.calculateSubtotal();
        const shipping = this.calculateShipping(subtotal);

        const total = subtotal + shipping - sanitizeNumber(this.discountValue);

        return total < 0 ? 0 : total;
    },

    /* -----------------------------------
       STORAGE
    ----------------------------------- */
    persist() {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(this.items));
        localStorage.setItem(DISCOUNT_STORAGE_KEY, this.discountValue);
    },

    /* -----------------------------------
       NAV COUNT
    ----------------------------------- */
    updateCount() {
        const el = document.getElementById("cartCount");
        if (!el) return;

        const count = this.items.reduce((sum, item) => sum + item.quantity, 0);
        el.textContent = count;
    }
};

/* ===================================
   PAGE INIT
=================================== */

document.addEventListener("DOMContentLoaded", () => {
    cart.normalize(); // 🔥 Important fix
    cart.updateCount();
    renderCartItems();
    setupCartEvents();
});

/* ===================================
   RENDER CART ITEMS (FIXED VERSION)
=================================== */

function renderCartItems() {

    const container = document.getElementById("cartItemsContainer");
    const emptyCart = document.getElementById("emptyCart");

    if (!container || !emptyCart) return;

    container.innerHTML = "";

    if (cart.items.length === 0) {
        container.style.display = "none";
        emptyCart.style.display = "block";
        updateCartSummary();
        return;
    }

    container.style.display = "block";
    emptyCart.style.display = "none";

    const fragment = document.createDocumentFragment();

    cart.items.forEach(item => {

        const product = item.product;

        const div = document.createElement("div");
        div.className = "cart-item";
        div.dataset.productId = product.id;

        div.innerHTML = `
            <div class="cart-item-image">
                <img src="${product.images?.[0] || ""}" alt="${product.name}">
            </div>
            <div class="cart-item-info">
                <h3>${product.name}</h3>
                <div>₹${sanitizeNumber(product.price).toFixed(2)}</div>
            </div>
            <div class="cart-item-actions">
                <button class="decrease" data-id="${product.id}">-</button>
                <input type="number" value="${item.quantity}" min="1" max="${MAX_QTY}">
                <button class="increase" data-id="${product.id}">+</button>
                <button class="remove" data-id="${product.id}">Remove</button>
            </div>
        `;

        fragment.appendChild(div);
    });

    container.appendChild(fragment);
    updateCartSummary();
}

/* ===================================
   EVENTS
=================================== */

function setupCartEvents() {

    const container = document.getElementById("cartItemsContainer");
    if (!container) return;

    container.addEventListener("click", e => {

        const btn = e.target.closest("button");
        if (!btn) return;

        const id = parseInt(btn.dataset.id);
        if (!id) return;

        const item = cart.items.find(i => i.product.id === id);
        if (!item) return;

        if (btn.classList.contains("increase"))
            cart.updateQuantity(id, item.quantity + 1);

        if (btn.classList.contains("decrease"))
            cart.updateQuantity(id, item.quantity - 1);

        if (btn.classList.contains("remove"))
            cart.removeItem(id);
    });

    container.addEventListener("change", e => {

        if (e.target.tagName !== "INPUT") return;

        const parent = e.target.closest(".cart-item");
        if (!parent) return;

        const id = parseInt(parent.dataset.productId);
        const qty = parseInt(e.target.value);

        cart.updateQuantity(id, qty);
    });

    const checkoutBtn = document.getElementById("checkoutBtn");
    if (checkoutBtn) {
        checkoutBtn.addEventListener("click", () => {
            if (cart.items.length === 0) {
                showToast("Your cart is empty!");
                return;
            }
            window.location.href = "checkout.html";
        });
    }

    const promoBtn = document.getElementById("applyPromo");
    if (promoBtn) {
        promoBtn.addEventListener("click", applyPromoCode);
    }
}

/* ===================================
   SUMMARY
=================================== */

function updateCartSummary() {

    const subtotal = cart.calculateSubtotal();
    const shipping = cart.calculateShipping(subtotal);
    const total = cart.calculateTotal();

    updateText("subtotal", `₹${subtotal.toFixed(2)}`);
    updateText("shipping", shipping === 0 ? "FREE" : `₹${shipping.toFixed(2)}`);
    updateText("discount", cart.discountValue > 0 ? `-₹${cart.discountValue}` : "₹0.00");
    updateText("total", `₹${total.toFixed(2)}`);
}

/* ===================================
   PROMO
=================================== */

function applyPromoCode() {

    const input = document.getElementById("promoInput");
    if (!input) return;

    const code = input.value.trim().toUpperCase();

    const PROMOS = {
        SAVE10: 10,
        SAVE50: 50,
        BIG100: 100
    };

    if (PROMOS[code]) {
        cart.discountValue = PROMOS[code];
        showToast(`Promo applied: ₹${PROMOS[code]} off`);
    } else {
        cart.discountValue = 0;
        showToast("Invalid promo code");
    }

    cart.persist();
    updateCartSummary();
}

/* ===================================
   TOAST
=================================== */

function showToast(message) {

    const toast = document.getElementById("toast");
    const msg = document.getElementById("toastMessage");

    if (!toast || !msg) return;

    msg.textContent = message;
    toast.classList.add("show");

    setTimeout(() => toast.classList.remove("show"), 2000);
}

function updateText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
}