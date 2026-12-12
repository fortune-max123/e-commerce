
// =====================================
// 1. VARIABLES AND DATA TYPES
// =====================================

let cart = [];

let selectedCategory = "All";

let searchTerm = "";

let currency = "₦";

// =====================================
// 2. PRODUCT ARRAY
// =====================================

const products = [
    {
        id: 1,
        name: "Classic Ladies Handbag",
        category: "Fashion",
        price: 25000,
        vendor: "Fashion World",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600"
    },

    {
        id: 2,
        name: "Wireless Headphones",
        category: "Electronics",
        price: 45000,
        vendor: "Tech Paradise",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
    },

    {
        id: 3,
        name: "Running Sneakers",
        category: "Shoes",
        price: 35000,
        vendor: "Shoe Empire",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
    },

    {
        id: 4,
        name: "Luxury Wristwatch",
        category: "Accessories",
        price: 55000,
        vendor: "Fashion World",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
    },

    {
        id: 5,
        name: "Smartphone",
        category: "Electronics",
        price: 180000,
        vendor: "Tech Paradise",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600"
    },

    {
        id: 6,
        name: "Designer Sunglasses",
        category: "Accessories",
        price: 18000,
        vendor: "Fashion World",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600"
    },

    {
        id: 7,
        name: "Casual White Sneakers",
        category: "Shoes",
        price: 40000,
        vendor: "Shoe Empire",
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600"
    },

    {
        id: 8,
        name: "Modern Laptop",
        category: "Electronics",
        price: 450000,
        vendor: "Tech Paradise",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600"
    }
];

// =====================================
// 3. SELECT HTML ELEMENTS
// =====================================

const productGrid = document.getElementById("productGrid");

const searchInput = document.getElementById("searchInput");

const emptyMessage = document.getElementById("emptyMessage");

const cartButton = document.getElementById("cartButton");

const cartOverlay = document.getElementById("cartOverlay");

const closeCart = document.getElementById("closeCart");

const cartItems = document.getElementById("cartItems");

const cartCount = document.getElementById("cartCount");

const cartTotal = document.getElementById("cartTotal");

const checkoutButton = document.getElementById("checkoutButton");

const categoryButtons = document.querySelectorAll(".category-btn");

// =====================================
// 4. FUNCTIONS TO DISPLAY PRODUCTS
// =====================================

function displayProducts() {

    // Clear previous products
    productGrid.innerHTML = "";

    // Filter products using conditions
    let filteredProducts = products.filter(function(product) {

        let matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        let matchesSearch =
            product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.vendor.toLowerCase().includes(searchTerm.toLowerCase());

        return matchesCategory && matchesSearch;

    });

    // Conditional statement
    if (filteredProducts.length === 0) {

        emptyMessage.hidden = false;

    } else {

        emptyMessage.hidden = true;

        // Loop through products
        for (let product of filteredProducts) {

            // Create product card
            let productCard = document.createElement("div");

            productCard.className = "product-card";

            productCard.innerHTML = `
                <img src="${product.image}"
                     alt="${product.name}"
                     loading="lazy">

                <div class="product-info">

                    <h3>${product.name}</h3>

                    <p class="vendor-name">
                        Sold by: ${product.vendor}
                    </p>

                    <p class="product-category">
                        ${product.category}
                    </p>

                    <p class="product-price">
                        ${currency}${product.price.toLocaleString("en-NG")}
                    </p>

                    <button class="add-button"
                            data-id="${product.id}">
                        Add to Cart
                    </button>

                </div>
            `;

            productGrid.appendChild(productCard);
        }
    }
}

// =====================================
// 5. ADD PRODUCT TO CART
// =====================================

function addToCart(productId) {

    let selectedProduct = products.find(function(product) {
        return product.id === productId;
    });

    if (!selectedProduct) {
        return;
    }

    let existingProduct = cart.find(function(item) {
        return item.id === productId;
    });

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({
            ...selectedProduct,
            quantity: 1
        });

    }

    updateCart();

    alert(selectedProduct.name + " added to your cart!");
}

// =====================================
// 6. UPDATE SHOPPING CART
// =====================================

function updateCart() {

    cartItems.innerHTML = "";

    let totalItems = 0;

    let totalPrice = 0;

    // Loop through cart items
    for (let item of cart) {

        totalItems += item.quantity;

        totalPrice += item.price * item.quantity;

        let cartItem = document.createElement("div");

        cartItem.className = "cart-item";

        cartItem.innerHTML = `

            <div>
                <h4>${item.name}</h4>

                <p>
                    ${currency}${item.price.toLocaleString("en-NG")}
                    × ${item.quantity}
                </p>

                <button class="remove-button"
                        data-id="${item.id}">
                    Remove
                </button>
            </div>

            <div class="quantity-controls">

                <button data-action="decrease"
                        data-id="${item.id}">−</button>

                <span>${item.quantity}</span>

                <button data-action="increase"
                        data-id="${item.id}">+</button>

            </div>
        `;

        cartItems.appendChild(cartItem);
    }

    // Update output
    cartCount.textContent = totalItems;

    cartTotal.textContent =
        currency + totalPrice.toLocaleString("en-NG");

    // Check whether cart is empty
    if (cart.length === 0) {

        cartItems.innerHTML =
            '<p class="empty-cart">Your cart is currently empty.</p>';
    }
}

// =====================================
// 7. CHANGE PRODUCT QUANTITY
// =====================================

function changeQuantity(productId, action) {

    let selectedItem = cart.find(function(item) {
        return item.id === productId;
    });

    if (!selectedItem) {
        return;
    }

    if (action === "increase") {

        selectedItem.quantity++;

    } else if (action === "decrease") {

        selectedItem.quantity--;

        if (selectedItem.quantity <= 0) {

            cart = cart.filter(function(item) {
                return item.id !== productId;
            });

        }
    }

    updateCart();
}

// =====================================
// 8. REMOVE PRODUCT FROM CART
// =====================================

function removeFromCart(productId) {

    cart = cart.filter(function(item) {
        return item.id !== productId;
    });

    updateCart();
}

// =====================================
// 9. SEARCH FUNCTIONALITY
// =====================================

searchInput.addEventListener("input", function(event) {

    searchTerm = event.target.value;

    displayProducts();

});

// =====================================
// 10. CATEGORY FILTER EVENTS
// =====================================

categoryButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        selectedCategory = button.dataset.category;

        // Change active category
        categoryButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        displayProducts();

    });

});

// =====================================
// 11. ADD TO CART EVENT
// =====================================

productGrid.addEventListener("click", function(event) {

    if (event.target.classList.contains("add-button")) {

        let productId = Number(event.target.dataset.id);

        addToCart(productId);
    }

});

// =====================================
// 12. CART QUANTITY AND REMOVE EVENTS
// =====================================

cartItems.addEventListener("click", function(event) {

    let productId = Number(event.target.dataset.id);

    if (event.target.dataset.action) {

        changeQuantity(productId, event.target.dataset.action);

    }

    if (event.target.classList.contains("remove-button")) {

        removeFromCart(productId);

    }

});

// =====================================
// 13. OPEN AND CLOSE CART EVENTS
// =====================================

cartButton.addEventListener("click", function() {

    cartOverlay.classList.add("show");

});

closeCart.addEventListener("click", function() {

    cartOverlay.classList.remove("show");

});

cartOverlay.addEventListener("click", function(event) {

    if (event.target === cartOverlay) {

        cartOverlay.classList.remove("show");

    }

});

// =====================================
// 14. CHECKOUT EVENT
// =====================================

checkoutButton.addEventListener("click", function() {

    if (cart.length === 0) {

        alert("Your shopping cart is empty!");

    } else {

        alert(
            "Thank you for shopping with MarketHub! " +
            "This is a demonstration checkout. " +
            "Online payment has not been connected."
        );

    }

});

// =====================================
// 15. DISPLAY PRODUCTS WHEN PAGE LOADS
// =====================================

displayProducts();

updateCart();
