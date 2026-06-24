const products = [
    {
        title: 'Classic Leather Shoes',
        price: 4500,
        image: 'pexels-bruno-mattos-2148523065-30232721.jpg',
        description: 'Premium quality leather shoes crafted for refined comfort and timeless style.'
    },
    {
        title: 'Premium Velvet Loafers',
        price: 5200,
        image: 'pexels-flinthuynh-37342620.jpg',
        description: 'Smooth velvet finish with a sleek silhouette for elevated everyday wear.'
    },
    {
        title: 'Casual Sneakers',
        price: 3800,
        image: 'pexels-jose-martin-segura-benites-1422456152-27174558.jpg',
        description: 'Lightweight sneakers designed to keep you comfortable while looking effortlessly sharp.'
    },
    {
        title: 'Casual Summer Sandals',
        price: 3800,
        image: 'pexels-yuliia-bas-6230057-6008231.jpg',
        description: 'Breathable sandals with a modern finish, perfect for warm-weather styling.'
    },
    {
        title: 'Designer Party Heels',
        price: 6500,
        image: 'pexels-a-darmel-8989596.jpg',
        description: 'Statement heels with luxurious detailing made for special events and evening looks.'
    },
    {
        title: 'Luxury Runner Sneakers',
        price: 4800,
        image: 'pexels-rebornfilmes-28861498.jpg',
        description: 'Sport-inspired sneakers with premium cushioning and standout design.'
    },
    {
        title: 'Formal Oxford Shoes',
        price: 5300,
        image: 'pexels-markusspiske-97048.jpg',
        description: 'Classic formal oxfords delivering sharp style and polished daytime elegance.'
    },
    {
        title: 'Bridal Embellished Sandals',
        price: 7200,
        image: 'pexels-laarkstudio-8842966.jpg',
        description: 'Embellished sandals crafted for wedding celebrations and bridal special occasions.'
    },
    {
        title: 'Velvet Platform Heels',
        price: 6800,
        image: 'pexels-wo-nfoni-media-311038690-27023948.jpg',
        description: 'Soft velvet heels with a platform base for extra elevation and luxe appeal.'
    },
    {
        title: 'Sport Luxe Trainers',
        price: 4200,
        image: 'pexels-jose-martin-segura-benites-1422456152-27174531.jpg',
        description: 'Modern trainers that balance active design with premium streetwear style.'
    },
    {
        title: 'Classic Slip-On Flats',
        price: 2800,
        image: 'pexels-rebornfilmes-28861498.jpg',
        description: 'Effortless slip-on flats for everyday elegance and relaxed comfort.'
    },
    {
        title: 'Premium Evening Mules',
        price: 6100,
        image: 'pexels-yuliia-bas-6230057-6008231.jpg',
        description: 'Refined evening mules with a modern edge and polished finishing details.'
    }
];

let cartCount = 0;
const collectionGrid = document.getElementById('collectionGrid');
const cartCountElement = document.getElementById('cartCount');
const openCartBtn = document.getElementById('openCartBtn');
const cartDrawer = document.getElementById('cartDrawer');
const cartDrawerOverlay = document.getElementById('cartDrawerOverlay');
const cartItemsContainer = document.getElementById('cartItems');
const cartTotalElement = document.getElementById('cartTotal');
const cartDeliveryElement = document.getElementById('cartDelivery');
const closeCartBtn = document.getElementById('closeCartBtn');
const checkoutBtn = document.getElementById('checkoutBtn');
const checkoutModal = document.getElementById('checkoutModal');
const checkoutModalOverlay = document.getElementById('checkoutModalOverlay');
const checkoutCloseBtn = document.getElementById('checkoutCloseBtn');
const checkoutSubtotalElement = document.getElementById('checkoutSubtotal');
const checkoutTotalElement = document.getElementById('checkoutTotal');
const completeCheckoutBtn = document.getElementById('completeCheckoutBtn');
const modal = document.getElementById('productModal');
const modalTitle = document.getElementById('modalTitle');
const modalPrice = document.getElementById('modalPrice');
const modalDescription = document.getElementById('modalDescription');
const modalImage = document.getElementById('modalImage');
const modalCloseBtn = document.getElementById('modalCloseBtn');
const modalOverlay = document.getElementById('modalOverlay');
const modalAddToCartBtn = document.getElementById('modalAddToCart');
let currentModalIndex = null;
const DELIVERY_CHARGE = 200;

function updateCartCount() {
    cartCountElement.textContent = cartCount;
}

function openCart() {
    cartDrawer.classList.add('open');
    cartDrawerOverlay.classList.add('visible');
}

function closeCart() {
    cartDrawer.classList.remove('open');
    cartDrawerOverlay.classList.remove('visible');
}

const cart = [];

function addToCart(index) {
    const product = products[index];
    const existingItem = cart.find(item => item.title === product.title);

    if (existingItem) {
        existingItem.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    cartCount += 1;
    updateCartCount();
    renderCartItems();
    openCart();
}

function removeCartItem(index) {
    const item = cart[index];
    if (!item) return;
    cartCount -= item.qty;
    cart.splice(index, 1);
    updateCartCount();
    renderCartItems();
}

function getCartSubtotal() {
    return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function getCartTotal() {
    const subtotal = getCartSubtotal();
    return subtotal > 0 ? subtotal + DELIVERY_CHARGE : 0;
}

function formatPrice(value) {
    return `Rs. ${value.toLocaleString('en-PK')}`;
}

function renderCartItems() {
    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart-msg">Your cart is empty.</p>';
        cartDeliveryElement.textContent = formatPrice(0);
        cartTotalElement.textContent = formatPrice(0);
        checkoutBtn.disabled = true;
        return;
    }

    cartDeliveryElement.textContent = formatPrice(DELIVERY_CHARGE);
    cartTotalElement.textContent = formatPrice(getCartTotal());
    checkoutBtn.disabled = false;

    cart.forEach((item, index) => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.title}">
            </div>
            <div class="cart-item-details">
                <h4>${item.title}</h4>
                <p>${formatPrice(item.price)}</p>
                <p>Qty: ${item.qty}</p>
            </div>
            <button class="cart-item-remove" data-index="${index}">Remove</button>
        `;
        cartItemsContainer.appendChild(cartItem);
    });

    cartTotalElement.textContent = formatPrice(getCartTotal());

    document.querySelectorAll('.cart-item-remove').forEach(button => {
        button.addEventListener('click', () => {
            removeCartItem(parseInt(button.dataset.index, 10));
        });
    });
}

function clearCart() {
    cart.length = 0;
    cartCount = 0;
    updateCartCount();
    renderCartItems();
}

function openModal(index) {
    const product = products[index];
    currentModalIndex = index;
    if (product) {
        modalTitle.textContent = product.title;
        modalPrice.textContent = formatPrice(product.price);
        modalDescription.textContent = product.description;
        modalImage.src = product.image;
        modalImage.alt = product.title;
        modal.classList.add('show');
    }
}

function closeModal() {
    modal.classList.remove('show');
}

function renderProducts() {
    collectionGrid.innerHTML = products.map((product, index) => `
        <article class="collection-card">
            <div class="collection-card-image" data-index="${index}">
                <img src="${product.image}" alt="${product.title}">
            </div>
            <div class="collection-card-body">
                <h3>${product.title}</h3>
                <p class="collection-price">${formatPrice(product.price)}</p>
                <button class="add-to-cart" data-index="${index}">Add to Cart</button>
            </div>
        </article>
    `).join('');

    document.querySelectorAll('.collection-card-image').forEach(imageBlock => {
        imageBlock.addEventListener('click', () => {
            const index = parseInt(imageBlock.dataset.index, 10);
            openModal(index);
        });
    });

    document.querySelectorAll('.collection-card-body .add-to-cart').forEach(button => {
        button.addEventListener('click', (event) => {
            event.stopPropagation();
            const index = parseInt(button.dataset.index, 10);
            addToCart(index);
        });
    });
}

modalCloseBtn.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', closeModal);
modalAddToCartBtn.addEventListener('click', () => {
    if (currentModalIndex !== null) {
        addToCart(currentModalIndex);
        closeModal();
    }
});

openCartBtn.addEventListener('click', (event) => {
    event.preventDefault();
    openCart();
});

closeCartBtn.addEventListener('click', closeCart);
cartDrawerOverlay.addEventListener('click', closeCart);
checkoutBtn.addEventListener('click', (event) => {
    event.preventDefault();
    if (cart.length === 0) {
        alert('Your cart is empty. Add items before checkout.');
        return;
    }
    closeCart();
    openCheckoutModal();
});

checkoutCloseBtn.addEventListener('click', closeCheckoutModal);
checkoutModalOverlay.addEventListener('click', closeCheckoutModal);
completeCheckoutBtn.addEventListener('click', () => {
    alert(`Thank you! Your order total is ${formatPrice(getCartTotal())}.`);
    clearCart();
    closeCheckoutModal();
});

function openCheckoutModal() {
    checkoutSubtotalElement.textContent = formatPrice(getCartSubtotal());
    checkoutTotalElement.textContent = formatPrice(getCartTotal());
    checkoutModal.classList.add('show');
}

function closeCheckoutModal() {
    checkoutModal.classList.remove('show');
}

renderProducts();
updateCartCount();
renderCartItems();
