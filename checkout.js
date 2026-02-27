/**
 * checkout.js
 * ------------------------------------------------
 * PRODUCTION-GRADE CHECKOUT CONTROLLER
 * ------------------------------------------------
 * Features:
 * ✔ Safe cart access
 * ✔ Order summary rendering
 * ✔ Payment method toggle
 * ✔ Strong validation
 * ✔ Place Order button FIXED
 * ✔ Order persistence
 * ✔ Cart clear + redirect
 * ------------------------------------------------
 */

"use strict";

/* =========================================
   DOM READY
========================================= */
document.addEventListener("DOMContentLoaded", initCheckout);

/* =========================================
   INIT CHECKOUT
========================================= */
function initCheckout() {
    const cart = getCartSafely();
    if (!cart) return redirectToCart();

    const items = cart.getItems();
    if (!Array.isArray(items) || items.length === 0) {
        return redirectToCart();
    }

    renderOrderSummary(items);
    setupPaymentToggle();
    bindCheckoutForm();
}

/* =========================================
   SAFE CART ACCESS
========================================= */
function getCartSafely() {
    if (!window.cart || typeof window.cart.getItems !== "function") {
        console.error("Cart not available");
        return null;
    }
    return window.cart;
}

/* =========================================
   ORDER SUMMARY
========================================= */
function renderOrderSummary(items) {
    const container = document.getElementById("summaryItems");
    if (!container) return;

    container.innerHTML = "";

    let subtotal = 0;

    items.forEach(item => {
        subtotal += item.price * item.quantity;
        container.appendChild(createSummaryItem(item));
    });

    const shipping = subtotal >= 1000 ? 0 : 50;
    const total = subtotal + shipping;

    updateText("subtotal", `₹${subtotal.toFixed(2)}`);
    updateText("shipping", `₹${shipping.toFixed(2)}`);
    updateText("total", `₹${total.toFixed(2)}`);
}

function createSummaryItem(item) {
    const div = document.createElement("div");
    div.className = "summary-item";

    div.innerHTML = `
        <div class="summary-item-image">
            <img src="${sanitizeURL(item.image)}" alt="${item.name}">
        </div>
        <div class="summary-item-info">
            <div class="summary-item-name">${item.name}</div>
            <div class="summary-item-details">
                Qty: ${item.quantity} × ₹${item.price}
            </div>
        </div>
    `;
    return div;
}

/* =========================================
   PAYMENT TOGGLE
========================================= */
function setupPaymentToggle() {
    const radios = document.querySelectorAll('input[name="payment"]');
    const cardBox = document.getElementById("cardDetails");

    if (!radios.length || !cardBox) return;

    radios.forEach(radio => {
        radio.addEventListener("change", () => {
            cardBox.style.display = radio.value === "card" ? "block" : "none";
        });
    });

    const checked = document.querySelector('input[name="payment"]:checked');
    cardBox.style.display = checked?.value === "card" ? "block" : "none";
}

/* =========================================
   FORM HANDLING (FIXED BUTTON)
========================================= */
function bindCheckoutForm() {
    const form = document.getElementById("checkoutForm");
    if (!form) return;

    form.addEventListener("submit", e => {
        e.preventDefault();

        if (!validateCheckout()) return;

        placeOrder();
    });
}

/* =========================================
   VALIDATION
========================================= */
function validateCheckout() {
    clearErrors();

    const payment = document.querySelector('input[name="payment"]:checked');
    if (!payment) {
        alert("Please select a payment method");
        return false;
    }

    if (payment.value === "card") {
        return (
            validateCardNumber() &&
            validateExpiry() &&
            validateCVV()
        );
    }

    return true;
}

function validateCardNumber() {
    const input = document.getElementById("cardNumber");
    const value = input.value.replace(/\s/g, "");

    if (!/^\d{16}$/.test(value)) {
        showError("cardNumberError", "Invalid card number");
        return false;
    }
    return true;
}

function validateExpiry() {
    const input = document.getElementById("expiryDate");
    if (!/^\d{2}\/\d{2}$/.test(input.value)) {
        showError("expiryDateError", "MM/YY required");
        return false;
    }
    return true;
}

function validateCVV() {
    const input = document.getElementById("cvv");
    if (!/^\d{3}$/.test(input.value)) {
        showError("cvvError", "Invalid CVV");
        return false;
    }
    return true;
}

/* =========================================
   PLACE ORDER (WORKING)
========================================= */
function placeOrder() {
    const cart = window.cart;
    const order = {
        id: "ORD-" + Date.now(),
        items: cart.getItems(),
        total: document.getElementById("total").textContent,
        date: new Date().toISOString()
    };

    // Save order (optional)
    localStorage.setItem("lastOrder", JSON.stringify(order));

    // Clear cart
    cart.clearCart();

    alert("✅ Order placed successfully!");
    window.location.href = "order-success.html";
}

/* =========================================
   HELPERS
========================================= */
function updateText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
}

function showError(id, msg) {
    const el = document.getElementById(id);
    if (el) el.textContent = msg;
}

function clearErrors() {
    document.querySelectorAll(".error-message").forEach(e => e.textContent = "");
}

function redirectToCart() {
    window.location.href = "cart.html";
}

function sanitizeURL(url) {
    try {
        return new URL(url, location.origin).href;
    } catch {
        return "";
    }
}
