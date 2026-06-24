
// Simple cart implementation with localStorage and cart drawer
const CART_KEY = 'vp_cart';
let cart = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
let currentModalProduct = null; // Track currently displayed product in modal

const cartBtn = document.querySelector('.cart-btn');
const addToCartButtons = document.querySelectorAll('.add-to-cart');
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cart-overlay');
const cartItemsContainer = document.getElementById('cartItems');
const cartTotalPriceEl = document.getElementById('cart-total-price');
const cartSubtotalEl = document.getElementById('cartSubtotal');
const cartDeliveryEl = document.getElementById('cartDelivery');
const closeCartBtn = document.getElementById('closeCartBtn');
const checkoutBtn = document.getElementById('checkoutBtn');
const checkoutModal = document.getElementById('checkoutModal');
const checkoutModalOverlay = document.getElementById('checkoutModalOverlay');
const checkoutCloseBtn = document.getElementById('checkoutCloseBtn');
const checkoutSubtotalEl = document.getElementById('checkoutSubtotal');
const checkoutTotalEl = document.getElementById('checkoutTotal');
const completeCheckoutBtn = document.getElementById('completeCheckoutBtn');
const DELIVERY_CHARGE = 200;

function saveCart() {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function formatPrice(num) {
    return 'Rs. ' + Number(num).toLocaleString('en-PK');
}

function updateCartCount() {
    const count = cart.reduce((s, i) => s + (i.qty || 1), 0);
    if (cartBtn) cartBtn.textContent = `Cart (${count})`;
}

function renderCart() {
    if (!cartItemsContainer) return;
    cartItemsContainer.innerHTML = '';
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart-msg">Your cart is empty.</p>';
        cartTotalPriceEl.textContent = 'Rs. 0';
        return;
    }

    let subtotal = 0;
    cart.forEach((item, index) => {
        const itemEl = document.createElement('div');
        itemEl.className = 'cart-item';
        itemEl.innerHTML = `
            <img class="cart-item-img" src="${item.image || ''}" alt="${item.title || ''}">
            <div class="cart-item-details">
                <h4>${item.title}</h4>
                <p>${formatPrice(item.price)}</p>
                <div style="font-size:13px;margin-top:6px">Qty: ${item.qty || 1}</div>
            </div>
            <div>
                <button class="remove-item-btn" data-index="${index}">Remove</button>
            </div>
        `;
        cartItemsContainer.appendChild(itemEl);
        subtotal += (item.price || 0) * (item.qty || 1);
    });

    if (cartSubtotalEl) cartSubtotalEl.textContent = formatPrice(subtotal);
    if (cartDeliveryEl) cartDeliveryEl.textContent = formatPrice(cart.length > 0 ? DELIVERY_CHARGE : 0);
    cartTotalPriceEl.textContent = formatPrice(cart.length > 0 ? subtotal + DELIVERY_CHARGE : 0);

    // attach remove listeners
    const removeButtons = cartItemsContainer.querySelectorAll('.remove-item-btn');
    removeButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const idx = parseInt(e.currentTarget.getAttribute('data-index'));
            cart.splice(idx, 1);
            saveCart();
            renderCart();
            updateCartCount();
        });
    });
}

// Open/close cart drawer
function openCart() {
    if (cartDrawer) cartDrawer.classList.add('open');
    if (cartOverlay) cartOverlay.classList.add('show');
    if (cartDrawer) cartDrawer.setAttribute('aria-hidden', 'false');
    renderCart();
}

function closeCart() {
    if (cartDrawer) cartDrawer.classList.remove('open');
    if (cartOverlay) cartOverlay.classList.remove('show');
    if (cartDrawer) cartDrawer.setAttribute('aria-hidden', 'true');
}

if (cartBtn) {
    cartBtn.addEventListener('click', (e) => {
        e.preventDefault();
        openCart();
    });
}

if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
if (cartOverlay) cartOverlay.addEventListener('click', closeCart);

// Add to cart
addToCartButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const card = e.currentTarget.closest('.product-card');
        if (!card) return;
        const titleEl = card.querySelector('.product-title');
        const priceEl = card.querySelector('.price');
        const imgEl = card.querySelector('img');
        const title = titleEl ? titleEl.textContent.trim() : 'Product';
        const priceText = priceEl ? priceEl.textContent.replace(/[^0-9]/g, '') : '0';
        const price = parseInt(priceText || '0', 10);
        const image = imgEl ? imgEl.getAttribute('src') : '';

        // if item exists, increment qty
        const existing = cart.find(i => i.title === title && i.price === price);
        if (existing) {
            existing.qty = (existing.qty || 1) + 1;
        } else {
            cart.push({ title, price, image, qty: 1 });
        }

        saveCart();
        updateCartCount();
        openCart();
    });
});

// Checkout button
if (checkoutBtn) {
    checkoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (cart.length === 0) {
            alert('Your cart is empty. Add items before checkout.');
            return;
        }
        closeCart();
        openCheckoutModal();
    });
}

if (checkoutCloseBtn) checkoutCloseBtn.addEventListener('click', closeCheckoutModal);
if (checkoutModalOverlay) checkoutModalOverlay.addEventListener('click', closeCheckoutModal);
if (completeCheckoutBtn) completeCheckoutBtn.addEventListener('click', () => {
    alert(`Thank you! Your order total is ${formatPrice(getCheckoutTotal())}.`);
    cart = [];
    saveCart();
    updateCartCount();
    renderCart();
    closeCheckoutModal();
});

function getCheckoutTotal() {
    const subtotal = cart.reduce((sum, i) => sum + (i.price || 0) * (i.qty || 1), 0);
    return subtotal > 0 ? subtotal + DELIVERY_CHARGE : 0;
}

function openCheckoutModal() {
    const subtotal = cart.reduce((sum, i) => sum + (i.price || 0) * (i.qty || 1), 0);
    if (checkoutSubtotalEl) checkoutSubtotalElement.textContent = formatPrice(subtotal);
    if (checkoutTotalEl) checkoutTotalEl.textContent = formatPrice(getCheckoutTotal());
    if (checkoutModal) checkoutModal.classList.add('show');
}

function closeCheckoutModal() {
    if (checkoutModal) checkoutModal.classList.remove('show');
}

// Modal open/close with dynamic product data
function openModal(productData = null) {
    const modal = document.getElementById('productModal');
    if (!modal) return;
    
    // If productData is provided, populate modal with it
    if (productData) {
        currentModalProduct = productData; // Store for Order Now button
        const modalTitle = document.getElementById('modal-title');
        const modalPrice = document.getElementById('modal-price');
        const modalDesc = document.getElementById('modal-desc');
        const modalImg = modal.querySelector('.modal-left img');
        
        if (modalTitle) modalTitle.textContent = productData.title || 'Product';
        if (modalPrice) modalPrice.textContent = formatPrice(productData.price || 0);
        if (modalDesc) modalDesc.textContent = productData.description || 'High-quality premium footwear from Valencia Pakistan.';
        if (modalImg) modalImg.src = productData.image || '';
        if (modalImg) modalImg.alt = productData.title || 'Product Image';
    }
    
    modal.style.display = 'block';
}

function closeModal() {
    const modal = document.getElementById('productModal');
    if (modal) modal.style.display = 'none';
}

// Attach click listeners to product images to open modal
document.addEventListener('DOMContentLoaded', function() {
    const productImages = document.querySelectorAll('.product-image');
    productImages.forEach(image => {
        image.style.cursor = 'pointer';
        image.addEventListener('click', function(e) {
            e.stopPropagation();
            const card = this.closest('.product-card');
            if (!card) return;
            
            const titleEl = card.querySelector('.product-title');
            const priceEl = card.querySelector('.price');
            const imgEl = card.querySelector('img');
            
            const productData = {
                title: titleEl ? titleEl.textContent.trim() : 'Product',
                price: priceEl ? parseInt(priceEl.textContent.replace(/[^0-9]/g, ''), 10) : 0,
                image: imgEl ? imgEl.getAttribute('src') : '',
                description: 'Premium quality footwear crafted for comfort and style. Available in multiple sizes with Cash on Delivery across Pakistan.'
            };
            
            openModal(productData);
        });
    });

    // Attach Order Now button handler
    const orderNowBtn = document.querySelector('.modal-buy-btn');
    if (orderNowBtn) {
        orderNowBtn.addEventListener('click', function(e) {
            e.preventDefault();
            if (!currentModalProduct) {
                alert('No product selected.');
                return;
            }

            // Add to cart
            const existing = cart.find(i => i.title === currentModalProduct.title && i.price === currentModalProduct.price);
            if (existing) {
                existing.qty = (existing.qty || 1) + 1;
            } else {
                cart.push({ 
                    title: currentModalProduct.title, 
                    price: currentModalProduct.price, 
                    image: currentModalProduct.image, 
                    qty: 1 
                });
            }

            saveCart();
            updateCartCount();
            closeModal();
            openCart();
        });
    }
});

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('productModal');
    if (modal && event.target === modal) {
        modal.style.display = 'none';
    }
});

// initial render
updateCartCount();
renderCart();

function getCartSubtotal() {
    return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function getCartTotal() {
    const subtotal = getCartSubtotal();
    return subtotal > 0 ? subtotal + DELIVERY_CHARGE : 0;
}

function clearCart() {
    cart.length = 0;
    saveCart();
    updateCartCount();
    renderCart();
}

if (checkoutBtn) {
    checkoutBtn.addEventListener('click', (event) => {
        event.preventDefault();
        if (cart.length === 0) {
            alert('Your cart is empty. Add items before checkout.');
            return;
        }
        closeCart();
        openCheckoutModal();
    });
}

if (checkoutCloseBtn) checkoutCloseBtn.addEventListener('click', closeCheckoutModal);
if (checkoutModalOverlay) checkoutModalOverlay.addEventListener('click', closeCheckoutModal);
if (completeCheckoutBtn) completeCheckoutBtn.addEventListener('click', () => {
    alert(`Thank you! Your order total is ${formatPrice(getCartTotal())}.`);
    clearCart();
    closeCheckoutModal();
});

function openCheckoutModal() {
    const subtotal = getCartSubtotal();
    if (checkoutSubtotalEl) checkoutSubtotalEl.textContent = formatPrice(subtotal);
    if (checkoutTotalEl) checkoutTotalEl.textContent = formatPrice(getCartTotal());
    if (checkoutModal) checkoutModal.classList.add('show');
}

function closeCheckoutModal() {
    if (checkoutModal) checkoutModal.classList.remove('show');
}