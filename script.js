// ===== Data =====
const perfumes = [
    {
        id: 1,
        name: "Gucci Flora",
        volume: "100ml",
        price: 5600,
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=500&fit=crop",
        description: "A vibrant floral fragrance with notes of peony, rose, and osmanthus",
        notes: ["Peony", "Rose", "Osmanthus"],
        gradient: "gradient-pink"
    },
    {
        id: 2,
        name: "GOOD GIRL",
        volume: "100ml",
        price: 8000,
        image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=400&h=500&fit=crop",
        description: "Bold and seductive with jasmine, tuberose, and almond notes",
        notes: ["Jasmine", "Tuberose", "Almond"],
        gradient: "gradient-purple"
    },
    {
        id: 3,
        name: "DUNHILL ICON",
        volume: "100ml",
        price: 11900,
        image: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=400&h=500&fit=crop",
        description: "Sophisticated blend of bergamot, black pepper, and vetiver",
        notes: ["Bergamot", "Black Pepper", "Vetiver"],
        gradient: "gradient-slate"
    },
    {
        id: 4,
        name: "DIOR SAUVAGE",
        volume: "100ml",
        price: 8999,
        image: "https://images.unsplash.com/photo-1590736969955-71cc94901144?w=400&h=500&fit=crop",
        description: "Fresh and powerful with calabrian bergamot and ambroxan",
        notes: ["Calabrian Bergamot", "Pepper", "Ambroxan"],
        gradient: "gradient-blue"
    }
];

// ===== State =====
let cart = [];

// ===== DOM Elements =====
const productsGrid = document.getElementById('productsGrid');
const cartBtn = document.getElementById('cartBtn');
const cartCount = document.getElementById('cartCount');
const cartOverlay = document.getElementById('cartOverlay');
const cartDrawer = document.getElementById('cartDrawer');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartFooter = document.getElementById('cartFooter');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const productModal = document.getElementById('productModal');
const closeProductModal = document.getElementById('closeProductModal');
const productDetailContent = document.getElementById('productDetailContent');
const checkoutModal = document.getElementById('checkoutModal');
const closeCheckout = document.getElementById('closeCheckout');
const checkoutForm = document.getElementById('checkoutForm');
const orderItems = document.getElementById('orderItems');
const orderTotal = document.getElementById('orderTotal');

// ===== Helper Functions =====
function formatPrice(price) {
    return '৳' + price.toLocaleString();
}

function getTotal() {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

function getTotalItems() {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
}

// ===== Render Products =====
function renderProducts() {
    productsGrid.innerHTML = perfumes.map(perfume => `
        <div class="product-card" data-id="${perfume.id}">
            <div class="product-image-container">
                <img src="${perfume.image}" alt="${perfume.name}" class="product-image" loading="lazy">
                <div class="product-overlay ${perfume.gradient}"></div>
                <button class="wishlist-btn" onclick="event.stopPropagation()">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
                    </svg>
                </button>
            </div>
            <h3 class="product-name">${perfume.name}</h3>
            <p class="product-volume">${perfume.volume}</p>
            <p class="product-description">${perfume.description}</p>
            <p class="product-price">${formatPrice(perfume.price)}</p>
            <div class="product-actions">
                <button class="btn-secondary" onclick="event.stopPropagation(); addToCart(${perfume.id})">Add to Cart</button>
                <button class="btn-primary" onclick="event.stopPropagation(); buyNow(${perfume.id})">Buy Now</button>
            </div>
        </div>
    `).join('');

    // Add click listeners for product detail
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', () => {
            const id = parseInt(card.dataset.id);
            showProductDetail(id);
        });
    });
}

// ===== Cart Functions =====
function addToCart(id) {
    const perfume = perfumes.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...perfume, quantity: 1 });
    }

    updateCartUI();
}

function updateQuantity(id, delta) {
    const item = cart.find(item => item.id === id);
    if (item) {
        item.quantity = Math.max(1, item.quantity + delta);
        if (item.quantity <= 0) {
            removeFromCart(id);
        } else {
            updateCartUI();
        }
    }
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartUI();
}

function updateCartUI() {
    // Update cart count badge
    const totalItems = getTotalItems();
    cartCount.textContent = totalItems;
    cartCount.classList.toggle('visible', totalItems > 0);

    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="cart-empty">
                <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/>
                    <path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>
                </svg>
                <p>Your cart is empty</p>
            </div>
        `;
        cartFooter.classList.remove('visible');
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-info">
                    <h3 class="cart-item-name">${item.name}</h3>
                    <p class="cart-item-volume">${item.volume}</p>
                    <p class="cart-item-price">${formatPrice(item.price)}</p>
                    <div class="cart-item-controls">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M5 12h14"/>
                            </svg>
                        </button>
                        <span class="qty-value">${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M5 12h14"/><path d="M12 5v14"/>
                            </svg>
                        </button>
                        <button class="remove-btn" onclick="removeFromCart(${item.id})">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');

        cartTotal.textContent = formatPrice(getTotal());
        cartFooter.classList.add('visible');
    }
}

function buyNow(id) {
    const perfume = perfumes.find(p => p.id === id);
    cart = [{ ...perfume, quantity: 1 }];
    updateCartUI();
    openCheckout();
}

// ===== Product Detail Modal =====
function showProductDetail(id) {
    const perfume = perfumes.find(p => p.id === id);

    productDetailContent.innerHTML = `
        <div class="detail-image-container">
            <img src="${perfume.image}" alt="${perfume.name}" class="detail-image">
            <div class="detail-overlay ${perfume.gradient}"></div>
        </div>
        <div class="detail-info">
            <h3>${perfume.name}</h3>
            <p class="detail-volume">${perfume.volume}</p>
            <p class="detail-price">${formatPrice(perfume.price)}</p>
            
            <div class="detail-description">
                <h4>Description</h4>
                <p>${perfume.description}</p>
            </div>
            
            <div class="detail-notes">
                <h4>Fragrance Notes</h4>
                <div class="notes-list">
                    ${perfume.notes.map(note => `<span class="note-tag">${note}</span>`).join('')}
                </div>
            </div>
            
            <div class="detail-actions">
                <button class="btn-secondary" onclick="addToCart(${perfume.id}); closeProductDetail();">Add to Cart</button>
                <button class="btn-primary" onclick="buyNow(${perfume.id}); closeProductDetail();">Buy Now</button>
            </div>
        </div>
    `;

    productModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeProductDetail() {
    productModal.classList.remove('active');
    document.body.style.overflow = '';
}

// ===== Cart Drawer =====
function openCart() {
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCartDrawer() {
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// ===== Checkout Modal =====
function openCheckout() {
    closeCartDrawer();

    // Update order summary
    orderItems.innerHTML = cart.map(item => `
        <div class="order-item">
            <span>${item.name} x ${item.quantity}</span>
            <span>${formatPrice(item.price * item.quantity)}</span>
        </div>
    `).join('');

    orderTotal.textContent = formatPrice(getTotal());

    checkoutModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCheckoutModal() {
    checkoutModal.classList.remove('active');
    document.body.style.overflow = '';
}

// ===== Event Listeners =====
// Cart button
cartBtn.addEventListener('click', openCart);
closeCart.addEventListener('click', closeCartDrawer);
cartOverlay.addEventListener('click', (e) => {
    if (e.target === cartOverlay) closeCartDrawer();
});

// Product modal
closeProductModal.addEventListener('click', closeProductDetail);
productModal.addEventListener('click', (e) => {
    if (e.target === productModal) closeProductDetail();
});

// Checkout
checkoutBtn.addEventListener('click', openCheckout);
closeCheckout.addEventListener('click', closeCheckoutModal);
checkoutModal.addEventListener('click', (e) => {
    if (e.target === checkoutModal) closeCheckoutModal();
});

// Form submission
checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = {
        name: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address').value,
        city: document.getElementById('city').value,
        zip: document.getElementById('zip').value,
        notes: document.getElementById('notes').value
    };

    // Validate required fields
    if (!formData.name || !formData.email || !formData.phone || !formData.address || !formData.city || !formData.zip) {
        alert('Please fill in all required fields');
        return;
    }

    // Success
    alert('Order placed successfully! We will contact you soon for delivery confirmation.');

    // Reset
    cart = [];
    updateCartUI();
    closeCheckoutModal();
    checkoutForm.reset();
});

// Keyboard escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeCartDrawer();
        closeProductDetail();
        closeCheckoutModal();
    }
});

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartUI();
});
