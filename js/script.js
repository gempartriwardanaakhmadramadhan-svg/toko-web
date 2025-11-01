// Enhanced Product Data with Categories
const products = [
    {
        id: 1,
        name: "Pizza Margherita",
        price: 50000,
        originalPrice: 65000,
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400",
        description: "Pizza klasik dengan saus tomat, keju mozzarella, dan basil segar",
        category: "makanan",
        rating: 4.8,
        reviews: 124,
        tags: ["populer", "vegetarian"],
        inStock: true
    },
    {
        id: 2,
        name: "Burger Deluxe",
        price: 65000,
        originalPrice: 80000,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
        description: "Patty daging sapi juicy dengan selada, tomat, dan saus spesial",
        category: "makanan",
        rating: 4.6,
        reviews: 89,
        tags: ["populer", "best-seller"],
        inStock: true
    },
    {
        id: 3,
        name: "Salad Caesar",
        price: 40000,
        image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=400",
        description: "Selada romaine segar dengan dressing Caesar dan crouton renyah",
        category: "makanan",
        rating: 4.4,
        reviews: 67,
        tags: ["sehat", "vegetarian"],
        inStock: true
    },
    {
        id: 4,
        name: "Pasta Carbonara",
        price: 60000,
        image: "https://images.unsplash.com/photo-1551892376-c73ba8b86727?w=400",
        description: "Pasta creamy dengan bacon, telur, dan keju Parmesan autentik",
        category: "makanan",
        rating: 4.7,
        reviews: 156,
        tags: ["italian", "creamy"],
        inStock: true
    },
    {
        id: 5,
        name: "Kue Coklat Lava",
        price: 35000,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400",
        description: "Kue coklat kaya dengan lava coklat meleleh di dalamnya",
        category: "dessert",
        rating: 4.9,
        reviews: 203,
        tags: ["manis", "populer"],
        inStock: true
    },
    {
        id: 6,
        name: "Kopi Cold Brew",
        price: 25000,
        image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=400",
        description: "Kopi cold brew yang menyegarkan dengan es dan aroma yang kuat",
        category: "minuman",
        rating: 4.5,
        reviews: 178,
        tags: ["segar", "kopi"],
        inStock: true
    },
    {
        id: 7,
        name: "Sushi Platter",
        price: 120000,
        originalPrice: 150000,
        image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400",
        description: "Berbagai jenis sushi segar dengan wasabi dan kecap asin",
        category: "makanan",
        rating: 4.8,
        reviews: 95,
        tags: ["japanese", "segar"],
        inStock: false
    },
    {
        id: 8,
        name: "Smoothie Bowl",
        price: 45000,
        image: "https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?w=400",
        description: "Smoothie bowl dengan topping buah-buahan segar dan granola",
        category: "makanan",
        rating: 4.3,
        reviews: 72,
        tags: ["sehat", "buah"],
        inStock: true
    }
];

let cart = JSON.parse(localStorage.getItem('gemparCart')) || [];
let currentFilter = 'all';

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    updateCartCount();
    setupEventListeners();
    updateCheckoutButton();
});

// Setup event listeners
function setupEventListeners() {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Checkout button
    document.getElementById('checkoutBtn').addEventListener('click', function() {
        if (cart.length === 0) {
            showToast('Keranjang Anda kosong!', 'error');
            return;
        }
        openCheckoutModal();
    });

    // Confirm order button
    document.getElementById('confirmOrderBtn').addEventListener('click', confirmOrder);

    // Filter products
    document.getElementById('productFilter')?.addEventListener('change', function(e) {
        currentFilter = e.target.value;
        loadProducts();
    });
}

// Load products with filtering
function loadProducts() {
    const productsContainer = document.getElementById('productsContainer');
    productsContainer.innerHTML = '';

    const filteredProducts = currentFilter === 'all' 
        ? products 
        : products.filter(product => product.category === currentFilter);

    if (filteredProducts.length === 0) {
        productsContainer.innerHTML = `
            <div class="col-12 text-center py-5">
                <i class="fas fa-search fa-3x text-muted mb-3"></i>
                <h4 class="text-muted">Tidak ada produk ditemukan</h4>
            </div>
        `;
        return;
    }

    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        productsContainer.innerHTML += productCard;
    });
}

// Create product card HTML
function createProductCard(product) {
    const discount = product.originalPrice ? 
        Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;
    
    return `
        <div class="col-lg-3 col-md-4 col-sm-6 mb-4">
            <div class="card product-card h-100 ${!product.inStock ? 'out-of-stock' : ''}">
                ${!product.inStock ? '<div class="out-of-stock-overlay">Habis</div>' : ''}
                ${discount > 0 ? `<div class="discount-badge">-${discount}%</div>` : ''}
                ${product.tags.includes('populer') ? '<div class="popular-badge">Populer</div>' : ''}
                
                <img src="${product.image}" class="card-img-top" alt="${product.name}" loading="lazy">
                
                <div class="card-body d-flex flex-column">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <h5 class="card-title">${product.name}</h5>
                        <span class="product-rating">
                            <i class="fas fa-star text-warning"></i> ${product.rating}
                        </span>
                    </div>
                    
                    <p class="card-text text-muted small">${product.description}</p>
                    
                    <div class="price-section mb-3">
                        ${product.originalPrice ? `
                            <div class="d-flex align-items-center">
                                <span class="original-price text-muted text-decoration-line-through me-2">
                                    Rp${product.originalPrice.toLocaleString('id-ID')}
                                </span>
                                <span class="product-price text-primary fw-bold">
                                    Rp${product.price.toLocaleString('id-ID')}
                                </span>
                            </div>
                        ` : `
                            <span class="product-price text-primary fw-bold">
                                Rp${product.price.toLocaleString('id-ID')}
                            </span>
                        `}
                    </div>

                    <div class="product-meta mb-3">
                        <small class="text-muted">
                            <i class="fas fa-comment me-1"></i>${product.reviews} reviews
                        </small>
                    </div>

                    <div class="mt-auto">
                        <div class="quantity-controls mb-3">
                            <button class="quantity-btn decrease" data-product-id="${product.id}">
                                <i class="fas fa-minus"></i>
                            </button>
                            <span class="quantity-display" id="quantity-${product.id}">1</span>
                            <button class="quantity-btn increase" data-product-id="${product.id}">
                                <i class="fas fa-plus"></i>
                            </button>
                        </div>
                        
                        <button class="btn btn-add-to-cart w-100 ${!product.inStock ? 'disabled' : ''}" 
                                onclick="addToCart(${product.id})" 
                                ${!product.inStock ? 'disabled' : ''}>
                            <i class="fas ${product.inStock ? 'fa-cart-plus' : 'fa-times'} me-2"></i>
                            ${product.inStock ? 'Tambah ke Keranjang' : 'Stok Habis'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Add to cart function
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product || !product.inStock) return;

    const quantityInput = document.getElementById(`quantity-${productId}`);
    const quantity = parseInt(quantityInput.textContent) || 1;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity
        });
    }

    saveCart();
    updateCartCount();
    updateCartDisplay();
    updateCheckoutButton();
    showToast(`${product.name} ditambahkan ke keranjang!`, 'success');
    
    // Reset quantity
    quantityInput.textContent = '1';
}

// Update quantity in product card
document.addEventListener('click', function(e) {
    if (e.target.closest('.quantity-btn')) {
        const button = e.target.closest('.quantity-btn');
        const productId = parseInt(button.dataset.productId);
        const quantityDisplay = document.getElementById(`quantity-${productId}`);
        let quantity = parseInt(quantityDisplay.textContent);

        if (button.classList.contains('increase')) {
            quantity++;
        } else if (button.classList.contains('decrease') && quantity > 1) {
            quantity--;
        }

        quantityDisplay.textContent = quantity;
    }
});

// Update cart count in navbar
function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update badge visibility
    if (totalItems === 0) {
        cartCount.style.display = 'none';
    } else {
        cartCount.style.display = 'flex';
    }
}

// Update cart display in modal
function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    const totalItems = document.getElementById('totalItems');

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="text-center py-5">
                <i class="fas fa-shopping-cart fa-3x text-muted mb-3"></i>
                <h5 class="text-muted">Keranjang Anda kosong</h5>
                <p class="text-muted">Silakan tambahkan produk ke keranjang</p>
            </div>
        `;
        cartTotal.textContent = '0';
        totalItems.textContent = '0';
        return;
    }

    let total = 0;
    let itemsCount = 0;

    cartItems.innerHTML = cart.map(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        itemsCount += item.quantity;

        return `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" loading="lazy">
                <div class="cart-item-details">
                    <h6>${item.name}</h6>
                    <p class="cart-item-price">Rp${item.price.toLocaleString('id-ID')} per item</p>
                    <div class="quantity-controls">
                        <button class="quantity-btn decrease" onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span class="quantity-display">${item.quantity}</span>
                        <button class="quantity-btn increase" onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})">
                            <i class="fas fa-plus"></i>
                        </button>
                        <i class="fas fa-trash remove-item" onclick="removeFromCart(${item.id})"></i>
                    </div>
                </div>
                <div class="text-end">
                    <strong class="cart-item-total">Rp${itemTotal.toLocaleString('id-ID')}</strong>
                </div>
            </div>
        `;
    }).join('');

    cartTotal.textContent = total.toLocaleString('id-ID');
    totalItems.textContent = itemsCount;
}

// Update quantity in cart
function updateCartQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }

    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = newQuantity;
        saveCart();
        updateCartCount();
        updateCartDisplay();
        updateCheckoutButton();
    }
}

// Remove item from cart
function removeFromCart(productId) {
    const item = cart.find(item => item.id === productId);
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    updateCartDisplay();
    updateCheckoutButton();
    showToast(`${item.name} dihapus dari keranjang`, 'warning');
}

// Update checkout button state
function updateCheckoutButton() {
    const checkoutBtn = document.getElementById('checkoutBtn');
    checkoutBtn.disabled = cart.length === 0;
}

// Open checkout modal
function openCheckoutModal() {
    // Close cart modal
    const cartModal = bootstrap.Modal.getInstance(document.getElementById('cartModal'));
    cartModal.hide();

    // Update order summary
    updateOrderSummary();

    // Open checkout modal
    const checkoutModal = new bootstrap.Modal(document.getElementById('checkoutModal'));
    checkoutModal.show();
}

// Update order summary in checkout modal
function updateOrderSummary() {
    const orderSummary = document.getElementById('orderSummary');
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    orderSummary.innerHTML = `
        <div class="order-items">
            ${cart.map(item => `
                <div class="d-flex justify-content-between align-items-center mb-2">
                    <div>
                        <strong>${item.name}</strong>
                        <br>
                        <small class="text-muted">${item.quantity} x Rp${item.price.toLocaleString('id-ID')}</small>
                    </div>
                    <strong>Rp${(item.price * item.quantity).toLocaleString('id-ID')}</strong>
                </div>
            `).join('')}
        </div>
        <hr>
        <div class="d-flex justify-content-between align-items-center">
            <strong>Total:</strong>
            <strong class="text-success">Rp${total.toLocaleString('id-ID')}</strong>
        </div>
    `;
}

// Confirm order function
function confirmOrder() {
    const form = document.getElementById('checkoutForm');
    
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address').value,
        payment: document.getElementById('payment').value
    };

    // Show loading state
    const confirmBtn = document.getElementById('confirmOrderBtn');
    const originalText = confirmBtn.innerHTML;
    confirmBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Memproses...';
    confirmBtn.disabled = true;

    // Simulate API call
    setTimeout(() => {
        const orderData = {
            customer: formData,
            items: cart,
            total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
            orderId: 'GW' + Date.now(),
            date: new Date().toLocaleString('id-ID')
        };

        // Save order to localStorage (simulate database)
        const orders = JSON.parse(localStorage.getItem('gemparOrders')) || [];
        orders.push(orderData);
        localStorage.setItem('gemparOrders', JSON.stringify(orders));

        // Show success message
        showToast(`Pesanan berhasil! Order ID: ${orderData.orderId}`, 'success');

        // Reset cart and form
        cart = [];
        saveCart();
        updateCartCount();
        updateCartDisplay();
        updateCheckoutButton();
        form.reset();

        // Close modal
        const checkoutModal = bootstrap.Modal.getInstance(document.getElementById('checkoutModal'));
        checkoutModal.hide();

        // Reset button
        confirmBtn.innerHTML = originalText;
        confirmBtn.disabled = false;

        // Show order confirmation
        showOrderConfirmation(orderData);
        
    }, 2000);
}

// Show order confirmation
function showOrderConfirmation(orderData) {
    const confirmationHTML = `
        <div class="text-center">
            <i class="fas fa-check-circle fa-4x text-success mb-3"></i>
            <h4 class="text-success">Pesanan Berhasil!</h4>
            <p class="mb-2"><strong>Order ID:</strong> ${orderData.orderId}</p>
            <p class="mb-2"><strong>Total:</strong> Rp${orderData.total.toLocaleString('id-ID')}</p>
            <p class="mb-3"><strong>Tanggal:</strong> ${orderData.date}</p>
            <p class="text-muted">Terima kasih telah berbelanja di Gempar Web!</p>
        </div>
    `;
    
    showToast(confirmationHTML, 'success', 10000);
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('gemparCart', JSON.stringify(cart));
}

// Show toast notification
function showToast(message, type = 'success', duration = 5000) {
    const toastContainer = document.querySelector('.toast-container');
    
    const toast = document.createElement('div');
    toast.className = `toast align-items-center text-white bg-${type === 'success' ? 'success' : type === 'error' ? 'danger' : 'warning'} border-0`;
    toast.setAttribute('role', 'alert');
    
    toast.innerHTML = `
        <div class="d-flex">
            <div class="toast-body">
                ${message}
            </div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
        </div>
    `;
    
    toastContainer.appendChild(toast);
    
    const bsToast = new bootstrap.Toast(toast, {
        autohide: true,
        delay: duration
    });
    
    bsToast.show();
    
    toast.addEventListener('hidden.bs.toast', () => {
        toastContainer.removeChild(toast);
    });
}

// Search functionality
function searchProducts(query) {
    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase()) ||
        product.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
    );
    
    const productsContainer = document.getElementById('productsContainer');
    productsContainer.innerHTML = '';
    
    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        productsContainer.innerHTML += productCard;
    });
}

// Add search functionality
document.addEventListener('DOMContentLoaded', function() {
    // You can add a search input in your HTML and then use this:
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'Cari produk...';
    searchInput.className = 'form-control mb-4';
    searchInput.addEventListener('input', (e) => searchProducts(e.target.value));
    
    const productsContainer = document.getElementById('productsContainer');
    productsContainer.parentNode.insertBefore(searchInput, productsContainer);
});

// Export functions for global access
window.addToCart = addToCart;
window.updateCartQuantity = updateCartQuantity;
window.removeFromCart = removeFromCart;