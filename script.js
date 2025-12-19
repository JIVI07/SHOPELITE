// ============================================
// PRODUCT DATA
// ============================================
const products = [
    {
        id: 1,
        name: "Premium Wireless Headphones",
        category: "electronics",
        price: 299.99,
        rating: 5,
        image: "/placeholder.svg?key=96yzp",
        description: "High-quality wireless headphones with noise cancellation"
    },
    {
        id: 2,
        name: "Minimalist Watch",
        category: "fashion",
        price: 199.99,
        rating: 4,
        image: "/placeholder.svg?key=qn2kq",
        description: "Elegant minimalist watch with leather strap"
    },
    {
        id: 3,
        name: "Designer Desk Lamp",
        category: "home",
        price: 149.99,
        rating: 5,
        image: "/placeholder.svg?key=scvfr",
        description: "Modern desk lamp with adjustable brightness"
    },
    {
        id: 4,
        name: "Portable Bluetooth Speaker",
        category: "electronics",
        price: 129.99,
        rating: 4,
        image: "/placeholder.svg?key=sit4f",
        description: "Compact speaker with powerful sound"
    },
    {
        id: 5,
        name: "Leather Backpack",
        category: "fashion",
        price: 249.99,
        rating: 5,
        image: "/placeholder.svg?key=nq5u8",
        description: "Premium leather backpack for professionals"
    },
    {
        id: 6,
        name: "Ceramic Vase Set",
        category: "home",
        price: 89.99,
        rating: 4,
        image: "/placeholder.svg?key=avp6c",
        description: "Set of 3 elegant ceramic vases"
    },
    {
        id: 7,
        name: "Smart Watch",
        category: "electronics",
        price: 399.99,
        rating: 5,
        image: "/placeholder.svg?key=08le2",
        description: "Advanced smart watch with fitness tracking"
    },
    {
        id: 8,
        name: "Designer Sunglasses",
        category: "fashion",
        price: 179.99,
        rating: 4,
        image: "/placeholder.svg?key=wkvj5",
        description: "UV protection designer sunglasses"
    },
    {
        id: 9,
        name: "Wool Throw Blanket",
        category: "home",
        price: 119.99,
        rating: 5,
        image: "/placeholder.svg?key=3kels",
        description: "Soft wool throw blanket in neutral tones"
    }
];

// ============================================
// NAVIGATION
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileToggle) {
        mobileToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            mobileToggle.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            if (mobileToggle) {
                mobileToggle.classList.remove('active');
            }
        });
    });
    
    // Update cart count
    updateCartCount();
    
    // Initialize page-specific functionality
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    if (currentPage === 'index.html' || currentPage === '') {
        loadFeaturedProducts();
    } else if (currentPage === 'products.html') {
        loadAllProducts();
        initializeFilters();
    } else if (currentPage === 'cart.html') {
        loadCartItems();
    } else if (currentPage === 'checkout.html') {
        loadCheckoutSummary();
        initializeCheckoutForm();
    } else if (currentPage === 'contact.html') {
        initializeContactForm();
    }
});

// ============================================
// PRODUCT DISPLAY FUNCTIONS
// ============================================
function createProductCard(product) {
    const stars = createStarRating(product.rating);
    
    return `
        <div class="product-card" data-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <p class="product-category">${product.category}</p>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">${stars}</div>
                <p class="product-price">$${product.price.toFixed(2)}</p>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        </div>
    `;
}

function createStarRating(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            stars += '<span class="star">★</span>';
        } else {
            stars += '<span class="star empty">★</span>';
        }
    }
    return stars;
}

function loadFeaturedProducts() {
    const featuredContainer = document.getElementById('featuredProducts');
    if (!featuredContainer) return;
    
    // Show first 6 products as featured
    const featuredProducts = products.slice(0, 6);
    featuredContainer.innerHTML = featuredProducts.map(product => 
        createProductCard(product)
    ).join('');
}

function loadAllProducts(filteredProducts = products) {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;
    
    productsGrid.innerHTML = filteredProducts.map(product => 
        createProductCard(product)
    ).join('');
}

// ============================================
// FILTER FUNCTIONS
// ============================================
