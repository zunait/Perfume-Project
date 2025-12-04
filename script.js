// ===== Data =====
const perfumes = [
    {
        id: 1,
        name: "Gucci Flora",
        volume: "100ml Eau de Parfum",
        price: 5600,
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=500&fit=crop",
        description: "A vibrant floral fragrance with enchanting notes of peony, rose, and osmanthus. This captivating scent embodies feminine elegance and natural beauty.",
        notes: ["Peony", "Rose", "Osmanthus", "Patchouli"],
        gradient: "gradient-rose"
    },
    {
        id: 2,
        name: "GOOD GIRL",
        volume: "80ml Eau de Parfum",
        price: 8000,
        image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=400&h=500&fit=crop",
        description: "Bold and seductive, this iconic fragrance balances jasmine and tuberose with delicate almond notes. A statement of confident femininity.",
        notes: ["Jasmine", "Tuberose", "Cocoa", "Almond"],
        gradient: "gradient-purple"
    },
    {
        id: 3,
        name: "DUNHILL ICON",
        volume: "100ml Eau de Parfum",
        price: 11900,
        image: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=400&h=500&fit=crop",
        description: "A sophisticated blend of bergamot, black pepper, and vetiver. This distinguished fragrance captures the essence of modern British luxury.",
        notes: ["Bergamot", "Black Pepper", "Vetiver", "Oud"],
        gradient: "gradient-slate"
    },
    {
        id: 4,
        name: "DIOR SAUVAGE",
        volume: "100ml Eau de Parfum",
        price: 8999,
        image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=400&h=500&fit=crop",
        description: "Fresh and powerful with Calabrian bergamot and ambroxan. A raw, noble essence that evokes wide-open spaces under an endless sky.",
        notes: ["Calabrian Bergamot", "Pepper", "Ambroxan", "Cedar"],
        gradient: "gradient-blue"
    },
    {
        id: 5,
        name: "TOM FORD Oud Wood",
        volume: "50ml Eau de Parfum",
        price: 15500,
        image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=400&h=500&fit=crop",
        description: "An exotic blend of rare oud, sandalwood, and Chinese pepper. This iconic fragrance represents the pinnacle of luxury perfumery.",
        notes: ["Rare Oud", "Sandalwood", "Chinese Pepper", "Vetiver"],
        gradient: "gradient-gold"
    },
    {
        id: 6,
        name: "CHANEL N°5",
        volume: "100ml Eau de Parfum",
        price: 12800,
        image: "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=400&h=500&fit=crop",
        description: "The timeless floral aldehyde masterpiece. A legendary bouquet of rose, jasmine, and vanilla that has defined elegance for over a century.",
        notes: ["Rose", "Jasmine", "Ylang-Ylang", "Vanilla"],
        gradient: "gradient-rose"
    },
    {
        id: 7,
        name: "CREED Aventus",
        volume: "100ml Eau de Parfum",
        price: 18900,
        image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=400&h=500&fit=crop",
        description: "A bold symphony of pineapple, birch, and musk. Crafted for the man of action, this iconic scent celebrates strength and vision.",
        notes: ["Pineapple", "Birch", "Musk", "Oak Moss"],
        gradient: "gradient-emerald"
    },
    {
        id: 8,
        name: "JO MALONE Wood Sage",
        volume: "100ml Cologne",
        price: 9500,
        image: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=400&h=500&fit=crop",
        description: "Fresh sea salt mingles with sage for an earthy, windswept scent. Escape to the rugged British coastline with this award-winning fragrance.",
        notes: ["Sea Salt", "Sage", "Grapefruit", "Ambrette"],
        gradient: "gradient-amber"
    }
];

// ===== State =====
let cart = [];
let wishlist = [];
let currentUser = null;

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

// Search elements
const searchBtn = document.getElementById('searchBtn');
const searchModal = document.getElementById('searchModal');
const closeSearch = document.getElementById('closeSearch');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');

// Wishlist elements
const wishlistBtn = document.getElementById('wishlistBtn');
const wishlistModal = document.getElementById('wishlistModal');
const closeWishlist = document.getElementById('closeWishlist');
const wishlistItems = document.getElementById('wishlistItems');
const wishlistCount = document.getElementById('wishlistCount');

// Profile elements
const profileBtn = document.getElementById('profileBtn');
const profileModal = document.getElementById('profileModal');
const closeProfile = document.getElementById('closeProfile');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const profileContent = document.getElementById('profileContent');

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
function renderProducts(productsToRender = perfumes) {
    productsGrid.innerHTML = productsToRender.map(perfume => `
        <div class="product-card" data-id="${perfume.id}">
            <div class="product-image-container" data-open-detail="${perfume.id}">
                <img src="${perfume.image}" alt="${perfume.name}" class="product-image" loading="lazy">
                <div class="product-overlay ${perfume.gradient}"></div>
                <button class="wishlist-btn ${wishlist.some(w => w.id === perfume.id) ? 'active' : ''}" data-wishlist="${perfume.id}">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="${wishlist.some(w => w.id === perfume.id) ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
                    </svg>
                </button>
            </div>
            <div class="product-info" data-open-detail="${perfume.id}">
                <h3 class="product-name">${perfume.name}</h3>
                <p class="product-volume">${perfume.volume}</p>
                <p class="product-description">${perfume.description}</p>
                <p class="product-price">${formatPrice(perfume.price)}</p>
            </div>
            <div class="product-actions">
                <button class="btn-secondary" data-add-cart="${perfume.id}">Add to Bag</button>
                <button class="btn-primary" data-buy-now="${perfume.id}">Buy Now</button>
            </div>
        </div>
    `).join('');
}

// ===== Global Event Delegation for Product Actions =====
document.addEventListener('click', function (e) {
    // Handle Add to Cart button
    const addCartBtn = e.target.closest('[data-add-cart]');
    if (addCartBtn) {
        e.preventDefault();
        e.stopPropagation();
        const id = parseInt(addCartBtn.dataset.addCart);
        addToCart(id, addCartBtn);
        return;
    }

    // Handle Buy Now button
    const buyNowBtn = e.target.closest('[data-buy-now]');
    if (buyNowBtn) {
        e.preventDefault();
        e.stopPropagation();
        const id = parseInt(buyNowBtn.dataset.buyNow);
        buyNow(id);
        return;
    }

    // Handle Wishlist button
    const wishlistBtn = e.target.closest('[data-wishlist]');
    if (wishlistBtn) {
        e.preventDefault();
        e.stopPropagation();
        const id = parseInt(wishlistBtn.dataset.wishlist);
        toggleWishlist(id);
        return;
    }

    // Handle clicking on product image or info to open detail
    const openDetail = e.target.closest('[data-open-detail]');
    if (openDetail && !e.target.closest('button')) {
        const id = parseInt(openDetail.dataset.openDetail);
        showProductDetail(id);
        return;
    }
});

// ===== Cart Functions =====
function addToCart(id, btnElement) {
    const perfume = perfumes.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...perfume, quantity: 1 });
    }

    updateCartUI();
    saveToLocalStorage();

    // Show brief feedback on the button
    if (btnElement) {
        const originalText = btnElement.textContent;
        btnElement.textContent = 'Added ✓';
        btnElement.style.pointerEvents = 'none';
        setTimeout(() => {
            btnElement.textContent = originalText;
            btnElement.style.pointerEvents = '';
        }, 1000);
    }
}

function updateQuantity(id, delta) {
    const item = cart.find(item => item.id === id);
    if (item) {
        item.quantity = Math.max(1, item.quantity + delta);
        if (item.quantity <= 0) {
            removeFromCart(id);
        } else {
            updateCartUI();
            saveToLocalStorage();
        }
    }
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartUI();
    saveToLocalStorage();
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
                <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/>
                    <path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>
                </svg>
                <p>Your bag is empty</p>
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
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M5 12h14"/>
                            </svg>
                        </button>
                        <span class="qty-value">${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M5 12h14"/><path d="M12 5v14"/>
                            </svg>
                        </button>
                        <button class="remove-btn" onclick="removeFromCart(${item.id})">
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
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
                <button class="btn-secondary" onclick="addToCart(${perfume.id}); closeProductDetail();">Add to Bag</button>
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
            <span>${item.name} × ${item.quantity}</span>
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

// ===== Search Functions =====
function openSearch() {
    searchModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    setTimeout(() => searchInput.focus(), 100);
}

function closeSearchModal() {
    searchModal.classList.remove('active');
    document.body.style.overflow = '';
    searchInput.value = '';
    searchResults.innerHTML = '<p class="search-hint">Start typing to search for perfumes...</p>';
}

function performSearch(query) {
    if (!query.trim()) {
        searchResults.innerHTML = '<p class="search-hint">Start typing to search for perfumes...</p>';
        return;
    }

    const results = perfumes.filter(p =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase()) ||
        p.notes.some(note => note.toLowerCase().includes(query.toLowerCase()))
    );

    if (results.length === 0) {
        searchResults.innerHTML = '<p class="no-results">No perfumes found matching your search.</p>';
        return;
    }

    searchResults.innerHTML = results.map(perfume => `
        <div class="search-result-item" onclick="showProductDetail(${perfume.id}); closeSearchModal();">
            <img src="${perfume.image}" alt="${perfume.name}" class="search-result-image">
            <div class="search-result-info">
                <h4>${perfume.name}</h4>
                <p>${perfume.volume}</p>
                <p class="search-result-price">${formatPrice(perfume.price)}</p>
            </div>
        </div>
    `).join('');
}

// ===== Wishlist Functions =====
function toggleWishlist(id) {
    const perfume = perfumes.find(p => p.id === id);
    const index = wishlist.findIndex(w => w.id === id);
    const isAdding = index === -1;

    if (isAdding) {
        wishlist.push(perfume);
    } else {
        wishlist.splice(index, 1);
    }

    // Update only the specific button instead of re-rendering all products
    const card = document.querySelector(`.product-card[data-id="${id}"]`);
    if (card) {
        const btn = card.querySelector('.wishlist-btn');
        const svg = btn.querySelector('svg');

        if (isAdding) {
            btn.classList.add('active');
            svg.setAttribute('fill', 'currentColor');
        } else {
            btn.classList.remove('active');
            svg.setAttribute('fill', 'none');
        }
    }

    updateWishlistUI();
    saveToLocalStorage();
}

function removeFromWishlist(id) {
    wishlist = wishlist.filter(w => w.id !== id);

    // Update the specific button in the product grid
    const card = document.querySelector(`.product-card[data-id="${id}"]`);
    if (card) {
        const btn = card.querySelector('.wishlist-btn');
        const svg = btn.querySelector('svg');
        btn.classList.remove('active');
        svg.setAttribute('fill', 'none');
    }

    updateWishlistUI();
    saveToLocalStorage();
}

function updateWishlistUI() {
    // Update count
    wishlistCount.textContent = wishlist.length;
    wishlistCount.classList.toggle('visible', wishlist.length > 0);

    // Update items
    if (wishlist.length === 0) {
        wishlistItems.innerHTML = `
            <div class="wishlist-empty">
                <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
                </svg>
                <p>Your wishlist is empty</p>
            </div>
        `;
    } else {
        wishlistItems.innerHTML = wishlist.map(item => `
            <div class="wishlist-item">
                <img src="${item.image}" alt="${item.name}" class="wishlist-item-image">
                <div class="wishlist-item-info">
                    <h4 class="wishlist-item-name">${item.name}</h4>
                    <p class="wishlist-item-volume">${item.volume}</p>
                    <p class="wishlist-item-price">${formatPrice(item.price)}</p>
                    <div class="wishlist-item-actions">
                        <button class="btn-secondary btn-small" onclick="addToCart(${item.id})">Add to Bag</button>
                        <button class="remove-btn" onclick="removeFromWishlist(${item.id})">
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

function openWishlist() {
    wishlistModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeWishlistModal() {
    wishlistModal.classList.remove('active');
    document.body.style.overflow = '';
}

// ===== Profile Functions =====
function openProfile() {
    profileModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    updateProfileUI();
}

function closeProfileModal() {
    profileModal.classList.remove('active');
    document.body.style.overflow = '';
}

function updateProfileUI() {
    if (currentUser) {
        document.getElementById('authTabs').style.display = 'none';
        document.getElementById('loginForm').style.display = 'none';
        document.getElementById('registerForm').style.display = 'none';
        profileContent.style.display = 'block';
        profileContent.innerHTML = `
            <div class="profile-header">
                <div class="profile-avatar">
                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">
                        <circle cx="12" cy="8" r="5"/>
                        <path d="M20 21a8 8 0 0 0-16 0"/>
                    </svg>
                </div>
                <h3>${currentUser.name}</h3>
                <p>${currentUser.email}</p>
            </div>
            <div class="profile-stats">
                <div class="stat-item">
                    <span class="stat-value">${cart.length}</span>
                    <span class="stat-label">Bag Items</span>
                </div>
                <div class="stat-item">
                    <span class="stat-value">${wishlist.length}</span>
                    <span class="stat-label">Wishlist</span>
                </div>
            </div>
            <button class="btn-secondary btn-logout" onclick="logout()">Sign Out</button>
        `;
    } else {
        document.getElementById('authTabs').style.display = 'flex';
        document.getElementById('loginForm').style.display = 'block';
        document.getElementById('registerForm').style.display = 'none';
        profileContent.style.display = 'none';
    }
}

function switchAuthTab(tab) {
    const loginTab = document.getElementById('loginTab');
    const registerTab = document.getElementById('registerTab');

    if (tab === 'login') {
        loginTab.classList.add('active');
        registerTab.classList.remove('active');
        loginForm.style.display = 'block';
        registerForm.style.display = 'none';
    } else {
        loginTab.classList.remove('active');
        registerTab.classList.add('active');
        loginForm.style.display = 'none';
        registerForm.style.display = 'block';
    }
}

function login(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        updateProfileUI();
        alert('Welcome back, ' + user.name + '!');
    } else {
        alert('Invalid email or password');
    }
}

function register(e) {
    e.preventDefault();
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;

    const users = JSON.parse(localStorage.getItem('users') || '[]');

    if (users.some(u => u.email === email)) {
        alert('Email already registered');
        return;
    }

    const newUser = { name, email, password };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    currentUser = newUser;
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    updateProfileUI();
    alert('Welcome to Fleur d\'Or, ' + name + '!');
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateProfileUI();
    alert('You have been signed out');
}

// ===== Local Storage =====
function saveToLocalStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

function loadFromLocalStorage() {
    const savedCart = localStorage.getItem('cart');
    const savedWishlist = localStorage.getItem('wishlist');
    const savedUser = localStorage.getItem('currentUser');

    if (savedCart) cart = JSON.parse(savedCart);
    if (savedWishlist) wishlist = JSON.parse(savedWishlist);
    if (savedUser) currentUser = JSON.parse(savedUser);
}

// ===== Event Listeners =====
// Cart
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

// Checkout form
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

    if (!formData.name || !formData.email || !formData.phone || !formData.address || !formData.city || !formData.zip) {
        alert('Please fill in all required fields');
        return;
    }

    alert('Thank you for your order! We will contact you soon to confirm delivery details.');

    cart = [];
    updateCartUI();
    saveToLocalStorage();
    closeCheckoutModal();
    checkoutForm.reset();
});

// Search
searchBtn.addEventListener('click', openSearch);
closeSearch.addEventListener('click', closeSearchModal);
searchModal.addEventListener('click', (e) => {
    if (e.target === searchModal) closeSearchModal();
});
searchInput.addEventListener('input', (e) => performSearch(e.target.value));

// Wishlist
wishlistBtn.addEventListener('click', openWishlist);
closeWishlist.addEventListener('click', closeWishlistModal);
wishlistModal.addEventListener('click', (e) => {
    if (e.target === wishlistModal) closeWishlistModal();
});

// Profile
profileBtn.addEventListener('click', openProfile);
closeProfile.addEventListener('click', closeProfileModal);
profileModal.addEventListener('click', (e) => {
    if (e.target === profileModal) closeProfileModal();
});
loginForm.addEventListener('submit', login);
registerForm.addEventListener('submit', register);

// Keyboard escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeCartDrawer();
        closeProductDetail();
        closeCheckoutModal();
        closeSearchModal();
        closeWishlistModal();
        closeProfileModal();
    }
});

// ===== Auto-Hide Header on Scroll =====
let lastScrollTop = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > lastScrollTop && scrollTop > 80) {
        // Scrolling down - hide header
        header.classList.add('hide');
    } else {
        // Scrolling up - show header
        header.classList.remove('hide');
    }

    lastScrollTop = scrollTop;
});

// ===== Gold Particles Animation =====
function createGoldParticles() {
    const container = document.getElementById('goldParticles');
    if (!container) return;

    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: 3px;
            height: 3px;
            background: radial-gradient(circle, rgba(212, 175, 55, 0.8) 0%, transparent 70%);
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            opacity: ${0.2 + Math.random() * 0.4};
            animation: floatParticle ${8 + Math.random() * 12}s ease-in-out infinite;
            animation-delay: ${-Math.random() * 10}s;
        `;
        container.appendChild(particle);
    }

    // Add keyframes for particle animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatParticle {
            0%, 100% {
                transform: translate(0, 0) scale(1);
                opacity: 0.3;
            }
            25% {
                transform: translate(30px, -40px) scale(1.2);
                opacity: 0.5;
            }
            50% {
                transform: translate(-20px, -80px) scale(0.8);
                opacity: 0.2;
            }
            75% {
                transform: translate(10px, -40px) scale(1.1);
                opacity: 0.4;
            }
        }
    `;
    document.head.appendChild(style);
}

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    loadFromLocalStorage();
    renderProducts();
    updateCartUI();
    updateWishlistUI();
    createGoldParticles();
});
