let savedProducts = JSON.parse(localStorage.getItem("edumartProducts") || "null");

let products = Array.isArray(savedProducts) ? savedProducts : [
    {
        name: "Notebook",
        price: 60,
        oldPrice: 80,
        description: "High-quality notebook for students. Perfect for class notes, assignments and daily study.",
        rating: "⭐⭐⭐⭐⭐",
        category: "Books",
        image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400"
    },
    {
        name: "Blue Pen",
        price: 10,
        oldPrice: 15,
        description: "Smooth-writing blue ball pen, ideal for everyday notes, exams and assignments.",
        rating: "⭐⭐⭐⭐⭐",
        category: "Stationery",
        image: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=400"
    },
    {
        name: "Geometry Box",
        price: 120,
        oldPrice: 150,
        description: "Complete geometry box for students, suitable for mathematics, drawing and measurement.",
        rating: "⭐⭐⭐⭐",
        category: "Geometry",
        image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400"
    },
    {
        name: "School Bag",
        price: 650,
        oldPrice: 850,
        description: "Spacious and durable school bag with comfortable straps, perfect for carrying books and study essentials.",
        rating: "⭐⭐⭐⭐⭐",
        category: "Bags",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400"
    },
    {
        name: "Calculator",
        price: 350,
        oldPrice: 450,
        description: "Easy-to-use calculator for students, suitable for everyday mathematical calculations.",
        rating: "⭐⭐⭐⭐",
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1574607383476-f517f260d30b?w=400"
    },
    {
        name: "Drawing Book",
        price: 80,
        oldPrice: 100,
        description: "Quality drawing book for students, perfect for sketching, colouring and creative activities.",
        rating: "⭐⭐⭐⭐⭐",
        category: "Books",
        image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400"
    }
];
// UPDATE CATEGORIES FOR EXISTING PRODUCTS

const defaultCategories = {
    "Notebook": "Books",
    "Blue Pen": "Stationery",
    "Geometry Box": "Geometry",
    "School Bag": "Bags",
    "Calculator": "Electronics",
    "Drawing Book": "Books"
    };
    const defaultDescriptions = {
    "Notebook": "High-quality notebook for students. Perfect for class notes, assignments and daily study.",
    "Blue Pen": "Smooth-writing blue ball pen, ideal for everyday notes, exams and assignments.",
    "Geometry Box": "Complete geometry box for students, suitable for mathematics, drawing and measurement.",
    "School Bag": "Spacious and durable school bag with comfortable straps, perfect for carrying books and study essentials.",
    "Calculator": "Easy-to-use calculator for students, suitable for everyday mathematical calculations.",
    "Drawing Book": "Quality drawing book for students, perfect for sketching, colouring and creative activities."
};
const defaultStock = {
    "Notebook": 100,
    "Blue Pen": 200,
    "Geometry Box": 50,
    "School Bag": 30,
    "Calculator": 40,
    "Drawing Book": 75
};

products.forEach(product => {
    if (!product.category) {
        product.category = defaultCategories[product.name] || "Stationery";
    }

    if (!product.description) {
        product.description = defaultDescriptions[product.name] || "No description available.";
    }
    if (product.stock === undefined) {
    product.stock = defaultStock[product.name] || 0;
}
});

localStorage.setItem("edumartProducts", JSON.stringify(products));

const productList = document.getElementById("product-list");

let cart = JSON.parse(localStorage.getItem("edumartCart")) || [];
console.log("Saved cart:", cart);
console.log("Current page:", window.location.pathname);


function displayProducts(productArray = products) {

    productList.innerHTML = "";

    productArray.forEach((product) => {

        productList.innerHTML += ` 
            <div class="product-card">

                <span class="discount-badge">
                    ${Math.round((product.oldPrice - product.price) / product.oldPrice * 100)}% OFF
                </span>

                <img src="${product.image}" alt="${product.name}">

                <h3>${product.name}</h3>
                <p>Category: ${product.category || "Uncategorized"}</p>
${product.stock <= 0
    ? '<p style="color:red; font-weight:bold;">OUT OF STOCK</p>'
    : '<p class="stock-info">Available Stock: ' + product.stock + '</p>'
}

                <div class="rating">${product.rating}</div>

                <p class="price">
                    ₹${product.price}
                    <del>₹${product.oldPrice}</del>
                </p>

                <button
                    onclick="addToCart(${products.indexOf(product)})"
                    ${product.stock <= 0 ? "disabled" : ""}
                >
                    ${product.stock <= 0 ? "Out of Stock" : "Add to Cart"}
                </button>

                <button onclick="window.location.href='product-details.html?id=${products.indexOf(product)}'">
                    View Details
                </button>

                <button onclick="addToWishlist(${products.indexOf(product)})">
                    ❤️ Add to Wishlist
                </button>

            </div>
        `;
    });
}


function addToCart(index) {

    const selectedProduct = products[index];

    const existingProduct = cart.find(
        item => item.name === selectedProduct.name
    );

    const currentQuantity = existingProduct
        ? existingProduct.quantity
        : 0;

    if (currentQuantity >= selectedProduct.stock) {
        alert("Sorry! " + selectedProduct.name + " is out of stock!");
        return;
    }

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            ...selectedProduct,
            quantity: 1
        });
    }

    localStorage.setItem("edumartCart", JSON.stringify(cart));

    updateCartCount();

    alert(selectedProduct.name + " added to cart!");
}

// PRODUCT SEARCH BY NAME AND CATEGORY

const searchInput = document.getElementById("searchInput");

if (searchInput) {
    searchInput.addEventListener("input", function () {

        const searchValue = this.value.toLowerCase().trim();

        const filteredProducts = products.filter(product =>
            product.name.toLowerCase().includes(searchValue) ||
            product.category.toLowerCase().includes(searchValue)
        );

        displayProducts(filteredProducts);
    });
}

// Display Shopping Cart
function displayCart() {
    const cartItems = document.getElementById("cart-items");
    const totalElement = document.getElementById("cart-total");
    const totalItemsElement = document.getElementById("total-items");

    if (!cartItems || !totalElement) return;

    cartItems.innerHTML = "";
    let total = 0;
    let totalQuantity = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<h3>Your cart is empty!</h3>";
        totalElement.textContent = "0";
        return;
    }

    cart.forEach((item, index) => {
        total += item.price * item.quantity;
        totalQuantity += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">

                <div>
                    <h3>${item.name}</h3>
                    <p>Price: ₹${item.price}</p>

                    <button onclick="changeQuantity(${index}, -1)">−</button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${index}, 1)">+</button>

                    <button class="remove-btn"
                    onclick="removeFromCart(${index})">
                    Remove
                    </button>
                </div>
            </div>
        `;
    });

    totalElement.textContent = total;
    totalItemsElement.textContent = totalQuantity;
}

// Change Product Quantity

function changeQuantity(index, change) {
    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    localStorage.setItem("edumartCart", JSON.stringify(cart));

    updateCartCount();
    displayCart();
}

// Remove Product

function removeFromCart(index) {
    cart.splice(index, 1);

    localStorage.setItem("edumartCart", JSON.stringify(cart));

    updateCartCount();
    displayCart();
}

// Checkout

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
    } else {
        alert("Thank you for shopping with EduMart!");
    }
}

// Load Cart Page

displayCart();
// Checkout Page

function displayCheckout() {
    const checkoutItems = document.getElementById("checkout-items");
    const checkoutTotal = document.getElementById("checkout-total");

    if (!checkoutItems || !checkoutTotal) return;

    checkoutItems.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
        checkoutItems.innerHTML = "<h3>Your cart is empty!</h3>";
        checkoutTotal.textContent = "0";
        return;
    }

    cart.forEach(item => {
        total += item.price * item.quantity;

        checkoutItems.innerHTML += `
            <p>${item.name} × ${item.quantity} — ₹${item.price * item.quantity}</p>
        `;
    });

    checkoutTotal.textContent = total;
    localStorage.setItem("edumartOriginalTotal", total);
localStorage.removeItem("edumartDiscount");
localStorage.removeItem("edumartFinalTotal");
}

// Load Checkout Page
displayCheckout();
// Place Order Function

const checkoutForm = document.getElementById("checkout-form");

if (checkoutForm) {
    checkoutForm.addEventListener("submit", function(event) {
        event.preventDefault();

        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        const customerName = document.getElementById("customer-name").value;
        const customerPhone = document.getElementById("customer-phone").value;

const customerAddress = document.getElementById("customer-address").value;
        const paymentMethod = document.querySelector('input[name="payment"]:checked').value;

localStorage.setItem("paymentMethod", paymentMethod);
        // Save purchased products
localStorage.setItem("orderedProducts", JSON.stringify(cart));

// Calculate order total
let orderTotal = cart.reduce((total, item) => {
    return total + (item.price * item.quantity);
}, 0);

localStorage.setItem("orderTotal", orderTotal);
const savedDiscount = Number(
    localStorage.getItem("edumartDiscount") || 0
);

orderTotal = orderTotal - savedDiscount;

localStorage.setItem("orderTotal", orderTotal);
        const orderId = "EDU" + Date.now();

localStorage.setItem("orderId", orderId);
const orderDate = new Date().toLocaleString();

localStorage.setItem("orderDate", orderDate);

        localStorage.setItem("customerName", customerName);

      const orderHistory = JSON.parse(
    localStorage.getItem("orderHistory") || "[]"
);
const currentUser = JSON.parse(
    localStorage.getItem("edumartCurrentUser") || "null"
);
// CHECK PRODUCT STOCK

for (const item of cart) {
    const product = products.find(
        p => p.name === item.name
    );

    if (!product || product.stock < item.quantity) {
        alert("Sorry! " + item.name + " is out of stock or has insufficient stock.");
        return;
    }
}

// REDUCE PRODUCT STOCK

cart.forEach(item => {
    const product = products.find(
        p => p.name === item.name
    );

    product.stock -= item.quantity;
});

// SAVE UPDATED STOCK

localStorage.setItem(
    "edumartProducts",
    JSON.stringify(products)
);
orderHistory.push({
    orderId: orderId,
    customerEmail: currentUser ? currentUser.email : "Guest",
    customerName: customerName,
    customerPhone: customerPhone,
customerAddress: customerAddress,
    orderDate: orderDate,
    paymentMethod: paymentMethod,
    products: [...cart],
    total: orderTotal
});

localStorage.setItem("orderHistory", JSON.stringify(orderHistory));
        cart = [];

        localStorage.setItem("edumartCart", JSON.stringify(cart));

        window.location.href = "success.html";
    });
}
function displayOrderHistory() {
    const ordersList = document.getElementById("orders-list");

    if (!ordersList) return;

   const allOrders = JSON.parse(
    localStorage.getItem("orderHistory") || "[]"
);

const currentUser = JSON.parse(
    localStorage.getItem("edumartCurrentUser") || "null"
);

if (!currentUser) {
    ordersList.innerHTML = "<h3>Please log in to view your orders.</h3>";
    return;
}

const orderHistory = allOrders.filter(
    order => order.customerEmail === currentUser.email
);

    if (orderHistory.length === 0) {
        ordersList.innerHTML = "<h3>You haven't placed any orders yet!</h3>";
        return;
    }

    ordersList.innerHTML = "";

    orderHistory.forEach(order => {
        const trackingStages = [
    "Confirmed",
    "Processing",
    "Shipped",
    "Delivered"
];

const currentStage = trackingStages.indexOf(
    order.status || "Confirmed"
);
        let productsHTML = "";

        order.products.forEach(item => {
            productsHTML += `
                <p>${item.name} × ${item.quantity} — ₹${item.price * item.quantity}</p>
            `;
        });

        ordersList.innerHTML += `
            <div class="order-card">
                <h3>Order ID: ${order.orderId}
    <span class="order-status">${order.status || "Confirmed"}</span>
</h3>

<div class="tracking-section">
    <h4>Order Tracking</h4>

    <div class="tracking-steps">

    <div class="tracking-step ${currentStage >= 0 ? 'active' : ''}">
        <span>✓</span>
        <p>Confirmed</p>
    </div>

    <div class="tracking-step ${currentStage >= 1 ? 'active' : ''}">
        <span>2</span>
        <p>Processing</p>
    </div>

    <div class="tracking-step ${currentStage >= 2 ? 'active' : ''}">
        <span>3</span>
        <p>Shipped</p>
    </div>

    <div class="tracking-step ${currentStage >= 3 ? 'active' : ''}">
        <span>4</span>
        <p>Delivered</p>
    </div>

</div>

<p>Date: ${order.orderDate}</p>
                <p>Customer: ${order.customerName}</p>
                <p>Payment: ${order.paymentMethod}</p>
                <h4>Products:</h4>
                ${productsHTML}
                <h3>Total: ₹${order.total}</h3>
            </div>
        `;
    });
}

displayOrderHistory();
// ADMIN DASHBOARD

function displayAdminDashboard() {

    const adminOrders = document.getElementById("admin-orders");

    if (adminOrders) {

        const orderHistory = JSON.parse(
            localStorage.getItem("orderHistory") || "[]"
        );

        const totalOrders = orderHistory.length;

        const totalSales = orderHistory.reduce((total, order) => {
            return total + Number(order.total);
        }, 0);

        document.getElementById("total-orders").textContent = totalOrders;
        document.getElementById("total-sales").textContent = totalSales;

        adminOrders.innerHTML = "";

        if (orderHistory.length === 0) {
            adminOrders.innerHTML = "<h3>No orders available yet!</h3>";
        } else {

            orderHistory.forEach(order => {
                adminOrders.innerHTML += `
                    <div class="order-card">
                        <h3>Order ID: ${order.orderId}</h3>
                        <p>Customer: ${order.customerName}</p>
                        <p>Phone: ${order.customerPhone || "Not available"}</p>
                        <p>Delivery Address: ${order.customerAddress || "Not available"}</p>
                        <p>Date: ${order.orderDate}</p>
                        <p>Payment: ${order.paymentMethod}</p>
                        <p>Total: ₹${order.total}</p>

                        <label>Update Status:</label>

                        <select onchange="updateOrderStatus('${order.orderId}', this.value)">
                            <option value="Confirmed" ${ (order.status || "Confirmed") === "Confirmed" ? "selected" : "" }>Confirmed</option>
                            <option value="Processing" ${order.status === "Processing" ? "selected" : ""}>Processing</option>
                            <option value="Shipped" ${order.status === "Shipped" ? "selected" : ""}>Shipped</option>
                            <option value="Delivered" ${order.status === "Delivered" ? "selected" : ""}>Delivered</option>
                        </select>
                    </div>
                `;
            });
        }
    }
// INVENTORY STATISTICS

const totalProducts = products.length;

const totalStock = products.reduce((total, product) => {
    return total + Number(product.stock || 0);
}, 0);

const outOfStock = products.filter(product => {
    return Number(product.stock || 0) === 0;
}).length;

const lowStock = products.filter(product => {
    return Number(product.stock || 0) > 0 &&
           Number(product.stock || 0) < 10;
}).length;

const totalProductsElement = document.getElementById("total-products");
const totalStockElement = document.getElementById("total-stock");
const outOfStockElement = document.getElementById("out-of-stock");
const lowStockElement = document.getElementById("low-stock");

if (totalProductsElement) totalProductsElement.textContent = totalProducts;
if (totalStockElement) totalStockElement.textContent = totalStock;
if (outOfStockElement) outOfStockElement.textContent = outOfStock;
if (lowStockElement) lowStockElement.textContent = lowStock;
// DISPLAY INVENTORY ALERTS

const inventoryAlerts = document.getElementById("inventory-alerts");

if (inventoryAlerts) {

    const lowStockProducts = products.filter(product =>
        Number(product.stock || 0) > 0 &&
        Number(product.stock || 0) < 10
    );

    const outOfStockProducts = products.filter(product =>
        Number(product.stock || 0) === 0
    );

    inventoryAlerts.innerHTML = "";

    if (lowStockProducts.length === 0 && outOfStockProducts.length === 0) {

        inventoryAlerts.innerHTML = "<p>✅ All products have sufficient stock!</p>";

    } else {

        lowStockProducts.forEach(product => {
            inventoryAlerts.innerHTML += `
                <p style="color:orange;">
                    ⚠️ ${product.name}: Only ${product.stock} left!
                </p>
            `;
        });

        outOfStockProducts.forEach(product => {
            inventoryAlerts.innerHTML += `
                <p style="color:red;">
                    ❌ ${product.name}: Out of stock!
                </p>
            `;
        });
    }
}
    // DISPLAY ADMIN PRODUCTS

   const adminProductList = document.getElementById("admin-product-list");

if (adminProductList) {

    adminProductList.innerHTML = "";

    products.forEach((product, index) => {

        adminProductList.innerHTML += `
            <div class="order-card">
                <h3>${product.name}</h3>

                <p class="stock-info">
                    Available Stock: ${product.stock}
                </p>

                ${product.stock < 10
                    ? '<p style="color:red; font-weight:bold;">⚠️ Low Stock!</p>'
                    : ''}

                <input
                    type="number"
                    id="stock-input-${index}"
                    value="${product.stock}"
                    min="0"
                    placeholder="Enter stock quantity"
                >

                <button onclick="updateProductStock(${index})">
                    Update Stock
                </button>

                <img src="${product.image}" alt="${product.name}" class="admin-product-image">

                <p>Price: ₹${product.price}</p>
                <p>Old Price: ₹${product.oldPrice}</p>

                <button onclick="editProduct(${index})">Edit</button>
                <button onclick="deleteProduct(${index})">Delete</button>
            </div>
        `;
    });
}
}

// UPDATE ORDER STATUS

function updateOrderStatus(orderId, newStatus) {

    const orderHistory = JSON.parse(
        localStorage.getItem("orderHistory") || "[]"
    );

    const order = orderHistory.find(
        item => item.orderId === orderId
    );

    if (order) {
        order.status = newStatus;

        localStorage.setItem(
            "orderHistory",
            JSON.stringify(orderHistory)
        );

        alert("Order status updated successfully!");
    }
}


// LOAD ADMIN DASHBOARD


const addProductForm = document.getElementById("add-product-form");

if (addProductForm) {
    addProductForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const newProduct = {
            name: document.getElementById("product-name").value,
            price: Number(document.getElementById("product-price").value),
            oldPrice: Number(document.getElementById("product-old-price").value),
            category: document.getElementById("product-category").value,
            stock: Number(document.getElementById("product-stock").value),
            rating: "⭐⭐⭐⭐⭐",
            image: document.getElementById("product-image").value
        };

        products.push(newProduct);

        localStorage.setItem(
            "edumartProducts",
            JSON.stringify(products)
        );

        alert("Product added successfully!");

        addProductForm.reset();
        displayAdminDashboard();
    });
        const adminProductList = document.getElementById("admin-product-list");

    if (adminProductList) {
        adminProductList.innerHTML = "";

        products.forEach((product, index) => {
            adminProductList.innerHTML += `
                <div class="order-card">
                    <h3>${product.name}</h3>
                    <p>Price: ₹${product.price}</p>
                    <img src="${product.image}" alt="${product.name}" class="admin-product-image">
                    <p>Old Price: ₹${product.oldPrice}</p>
                    <button onclick="editProduct(${index})">Edit</button>
                    <button onclick="deleteProduct(${index})">Delete</button>
                </div>
            `;
        });
    }
}
function deleteProduct(index) {
    if (confirm("Are you sure you want to delete this product?")) {
        products.splice(index, 1);

        localStorage.setItem(
            "edumartProducts",
            JSON.stringify(products)
        );

        displayAdminDashboard();

        alert("Product deleted successfully!");
    }
}
function editProduct(index) {
    const product = products[index];

    const newName = prompt("Enter Product Name:", product.name);
    if (newName === null) return;

    const newPrice = prompt("Enter Product Price:", product.price);
    if (newPrice === null) return;

    const newOldPrice = prompt("Enter Old Price:", product.oldPrice);
    if (newOldPrice === null) return;

    const newImage = prompt("Enter Product Image URL:", product.image);
    if (newImage === null) return;

    product.name = newName;
    product.price = Number(newPrice);
    product.oldPrice = Number(newOldPrice);
    product.image = newImage;

    localStorage.setItem(
        "edumartProducts",
        JSON.stringify(products)
    );

    displayAdminDashboard();

    alert("Product updated successfully!");
}
// CUSTOMER REGISTRATION AND LOGIN

function hashPassword(password) {
    return crypto.subtle.digest(
        "SHA-256",
        new TextEncoder().encode(password)
    ).then(hash =>
        Array.from(new Uint8Array(hash))
            .map(byte => byte.toString(16).padStart(2, "0"))
            .join("")
    );
}

// CUSTOMER REGISTRATION

const registerForm = document.getElementById("register-form");

if (registerForm) {
    registerForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const name = document.getElementById("register-name").value.trim();
        const email = document.getElementById("register-email").value.trim().toLowerCase();
        const password = document.getElementById("register-password").value;
        const confirmPassword = document.getElementById("confirm-password").value;

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        const users = JSON.parse(localStorage.getItem("edumartUsers")) || [];

        if (users.some(user => user.email === email)) {
            alert("This email is already registered!");
            return;
        }

        const hashedPassword = await hashPassword(password);

        users.push({
            name: name,
            email: email,
            password: hashedPassword
        });

        localStorage.setItem("edumartUsers", JSON.stringify(users));

        alert("Registration successful! Please login.");

        window.location.href = "login.html";
    });
}

// CUSTOMER LOGIN

const loginForm = document.getElementById("login-form");

if (loginForm) {
    loginForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const email = document.getElementById("login-email").value.trim().toLowerCase();
        const password = document.getElementById("login-password").value;

        const users = JSON.parse(localStorage.getItem("edumartUsers")) || [];

        const hashedPassword = await hashPassword(password);

        const user = users.find(
            user => user.email === email && user.password === hashedPassword
        );

        if (user) {
            localStorage.setItem("edumartCurrentUser", JSON.stringify({
                name: user.name,
                email: user.email
            }));

            alert("Login successful! Welcome to EduMart.");

            window.location.href = "index.html";
        } else {
            alert("Invalid email or password!");
        }
    });
}
// DISPLAY LOGGED-IN CUSTOMER

const accountLinks = document.getElementById("account-links");

if (accountLinks) {
    const currentUser = JSON.parse(
        localStorage.getItem("edumartCurrentUser") || "null"
    );

    if (currentUser) {
        accountLinks.innerHTML = `
            <span>Welcome, ${currentUser.name}</span>
            <a href="account.html">My Account</a>
            <button onclick="logoutUser()">Logout</button>
        `;
    }
}

// CUSTOMER LOGOUT

function logoutUser() {
    localStorage.removeItem("edumartCurrentUser");

    alert("You have logged out successfully!");

    window.location.href = "index.html";
}
// DISPLAY CUSTOMER ACCOUNT DETAILS

const accountName = document.getElementById("account-name");
const accountEmail = document.getElementById("account-email");

if (accountName && accountEmail) {
    const currentUser = JSON.parse(
        localStorage.getItem("edumartCurrentUser") || "null"
    );

    if (currentUser) {
        accountName.textContent = currentUser.name;
        accountEmail.textContent = currentUser.email;
    } else {
        alert("Please login to view your account!");
        window.location.href = "login.html";
    }
}
// CUSTOMER CHANGE PASSWORD

const changePasswordForm = document.getElementById("change-password-form");

if (changePasswordForm) {
    changePasswordForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const currentPassword = document.getElementById("current-password").value;
        const newPassword = document.getElementById("new-password").value;
        const confirmNewPassword = document.getElementById("confirm-new-password").value;

        const currentUser = JSON.parse(
            localStorage.getItem("edumartCurrentUser") || "null"
        );

        const users = JSON.parse(
            localStorage.getItem("edumartUsers") || "[]"
        );

        const user = users.find(u => u.email === currentUser.email);

        const hashedCurrentPassword = await hashPassword(currentPassword);

        if (user.password !== hashedCurrentPassword) {
            alert("Current password is incorrect!");
            return;
        }

        if (newPassword !== confirmNewPassword) {
            alert("New passwords do not match!");
            return;
        }

        if (newPassword.length < 8) {
            alert("New password must contain at least 8 characters!");
            return;
        }

        user.password = await hashPassword(newPassword);

        localStorage.setItem("edumartUsers", JSON.stringify(users));

        alert("Password changed successfully!");

        changePasswordForm.reset();
    });
}
// FORGOT PASSWORD FUNCTIONALITY

const forgotPasswordForm = document.getElementById("forgot-password-form");

if (forgotPasswordForm) {
    forgotPasswordForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const email = document.getElementById("forgot-email").value.trim().toLowerCase();
        const newPassword = document.getElementById("reset-password").value;
        const confirmPassword = document.getElementById("confirm-reset-password").value;

        const users = JSON.parse(
            localStorage.getItem("edumartUsers") || "[]"
        );

        const user = users.find(u => u.email === email);

        if (!user) {
            alert("No account found with this email!");
            return;
        }

        if (newPassword.length < 8) {
            alert("Password must contain at least 8 characters!");
            return;
        }

        if (newPassword !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        user.password = await hashPassword(newPassword);

        localStorage.setItem("edumartUsers", JSON.stringify(users));

        alert("Password reset successfully!");

        forgotPasswordForm.reset();

        window.location.href = "login.html";
    });
}
// SHOW OR HIDE PASSWORD

function togglePassword(inputId) {
    const passwordInput = document.getElementById(inputId);

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
    } else {
        passwordInput.type = "password";
    }
}
// CUSTOMER EDIT PROFILE

const editProfileForm = document.getElementById("edit-profile-form");

if (editProfileForm) {
    editProfileForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const newName = document.getElementById("edit-name").value.trim();
        const newEmail = document.getElementById("edit-email").value.trim().toLowerCase();

        const currentUser = JSON.parse(
            localStorage.getItem("edumartCurrentUser") || "null"
        );

        const users = JSON.parse(
            localStorage.getItem("edumartUsers") || "[]"
        );

        const user = users.find(u => u.email === currentUser.email);

        if (users.some(u => u.email === newEmail && u.email !== currentUser.email)) {
            alert("This email is already registered!");
            return;
        }

        user.name = newName;
        user.email = newEmail;

        currentUser.name = newName;
        currentUser.email = newEmail;

        localStorage.setItem("edumartUsers", JSON.stringify(users));
        localStorage.setItem("edumartCurrentUser", JSON.stringify(currentUser));

        document.getElementById("account-name").textContent = newName;
        document.getElementById("account-email").textContent = newEmail;

        alert("Profile updated successfully!");

        editProfileForm.reset();
    });
}
// FILTER PRODUCTS BY CATEGORY

function filterCategory(category) {
    const filteredProducts = products.filter(product =>
        product.category === category
    );

    displayProducts(filteredProducts);

    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });
}
// SHOW ALL PRODUCTS

function showAllProducts() {
    displayProducts(products);

    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });
}
// SORT PRODUCTS

function sortProducts() {
    const sortValue = document.getElementById("sortProducts").value;

    let sortedProducts = [...products];

    if (sortValue === "low-high") {
        sortedProducts.sort((a, b) => a.price - b.price);
    } 
    else if (sortValue === "high-low") {
        sortedProducts.sort((a, b) => b.price - a.price);
    } 
    else if (sortValue === "a-z") {
        sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
    } 
    else if (sortValue === "z-a") {
        sortedProducts.sort((a, b) => b.name.localeCompare(a.name));
    }

    displayProducts(sortedProducts);
}
// CLEAR PRODUCT SEARCH

function clearSearch() {
    const searchInput = document.getElementById("searchInput");

    searchInput.value = "";

    displayProducts(products);
}
// DISPLAY PRODUCT DETAILS

const productDetailsContainer = document.getElementById("product-details");

if (productDetailsContainer) {

    const productIndex = Number(
        new URLSearchParams(window.location.search).get("id")
    );

    const product = products[productIndex];
    // SAVE RECENTLY VIEWED PRODUCTS

if (product) {

    let recentlyViewed = JSON.parse(
        localStorage.getItem("recentlyViewed") || "[]"
    );

    recentlyViewed = recentlyViewed.filter(
        index => index !== productIndex
    );

    recentlyViewed.unshift(productIndex);

    recentlyViewed = recentlyViewed.slice(0, 5);

    localStorage.setItem(
        "recentlyViewed",
        JSON.stringify(recentlyViewed)
    );
}

    if (product) {
        productDetailsContainer.innerHTML = `
            <div class="product-details-card">
                <img src="${product.image}" alt="${product.name}">

                <div class="product-info">
                    <h2>${product.name}</h2>
                    <p class="rating">${product.rating}</p>

                    <h3>₹${product.price}</h3>
                    <del>₹${product.oldPrice}</del>

                    <p>Category: ${product.category}</p>
                    <p class="product-description">
    ${product.description || "No description available."}
</p>

                    <button onclick="addToCart(${productIndex})">
                        Add to Cart
                    </button>
                </div>
            </div>
        `;
    } else {
        productDetailsContainer.innerHTML = "<h2>Product not found!</h2>";
    }
}
// CUSTOMER REVIEWS

const reviewForm = document.getElementById("review-form");
const reviewsList = document.getElementById("reviews-list");

const reviewProductId = new URLSearchParams(
    window.location.search
).get("id");

const reviewStorageKey = "edumartReviews_" + reviewProductId;

function displayReviews() {
    if (!reviewsList) return;

    const reviews = JSON.parse(
        localStorage.getItem(reviewStorageKey) || "[]"
    );

    reviewsList.innerHTML = "";

    if (reviews.length === 0) {
        reviewsList.innerHTML = "<p>No reviews yet. Be the first to review!</p>";
        return;
    }

    reviews.forEach(review => {
        reviewsList.innerHTML += `
            <div class="review-card">
                <h3>${review.name}</h3>
                <p>${"⭐".repeat(Number(review.rating))}</p>
                <p>${review.text}</p>
                <small>${review.date}</small>
            </div>
        `;
    });
}

if (reviewForm) {
    reviewForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const review = {
            name: document.getElementById("review-name").value.trim(),
            rating: document.getElementById("review-rating").value,
            text: document.getElementById("review-text").value.trim(),
            date: new Date().toLocaleDateString()
        };

        const reviews = JSON.parse(
            localStorage.getItem(reviewStorageKey) || "[]"
        );

        reviews.push(review);

        localStorage.setItem(
            reviewStorageKey,
            JSON.stringify(reviews)
        );

        alert("Review submitted successfully!");

        reviewForm.reset();

        displayReviews();
    });

    displayReviews();
}
// WISHLIST FUNCTIONALITY

function addToWishlist(index) {
    let wishlist = JSON.parse(
        localStorage.getItem("edumartWishlist") || "[]"
    );

    const selectedProduct = products[index];

    const alreadyAdded = wishlist.some(
        product => product.name === selectedProduct.name
    );

    if (alreadyAdded) {
        alert("This product is already in your Wishlist!");
        return;
    }

    wishlist.push(selectedProduct);

    localStorage.setItem(
        "edumartWishlist",
        JSON.stringify(wishlist)
    );

    alert("Product added to Wishlist successfully! ❤️");
}
// DISPLAY WISHLIST PRODUCTS

function displayWishlist() {
    const wishlistContainer = document.getElementById("wishlist-products");

    if (!wishlistContainer) return;

    const wishlist = JSON.parse(
        localStorage.getItem("edumartWishlist") || "[]"
    );

    wishlistContainer.innerHTML = "";

    if (wishlist.length === 0) {
        wishlistContainer.innerHTML = "<h3>Your Wishlist is empty! ❤️</h3>";
        return;
    }

    wishlist.forEach((product, index) => {
        wishlistContainer.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p class="price">₹${product.price}</p>

                <button onclick="addWishlistItemToCart('${product.name}')">
                    Add to Cart
                </button>

                <button onclick="removeWishlistItem(${index})">
                    Remove ❤️
                </button>
            </div>
        `;
    });
}

function removeWishlistItem(index) {
    let wishlist = JSON.parse(
        localStorage.getItem("edumartWishlist") || "[]"
    );

    wishlist.splice(index, 1);

    localStorage.setItem(
        "edumartWishlist",
        JSON.stringify(wishlist)
    );

    displayWishlist();
}

function addWishlistItemToCart(productName) {
    const productIndex = products.findIndex(
        product => product.name === productName
    );

    if (productIndex !== -1) {
        addToCart(productIndex);
    }
}

displayWishlist();
// COUPON SYSTEM

function applyCoupon() {
    const couponInput = document.getElementById("coupon-code");
    const couponMessage = document.getElementById("coupon-message");

    if (!couponInput || !couponMessage) return;

    const couponCode = couponInput.value.trim().toUpperCase();

    const checkoutTotal = document.getElementById("checkout-total");

    const originalTotal = Number(
        localStorage.getItem("edumartOriginalTotal")
    );

    if (couponCode === "EDUMART10") {
        if (!originalTotal || originalTotal <= 0) {
            couponMessage.textContent = "No order total found!";
            return;
        }

        const discount = originalTotal * 0.10;
        const finalTotal = originalTotal - discount;

        checkoutTotal.textContent = finalTotal.toFixed(2);

        localStorage.setItem("edumartDiscount", discount);
        localStorage.setItem("edumartFinalTotal", finalTotal);

        couponMessage.textContent =
            "🎉 Coupon applied! You saved ₹" + discount.toFixed(2);
    } else {
        couponMessage.textContent = "Invalid coupon code!";
    }
}
// UPDATE CART COUNT

function updateCartCount() {
    const cartCount = document.getElementById("cart-count");

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity, 0
    );

    if (cartCount) {
        cartCount.textContent = totalItems;
    }
}

// LOAD PRODUCTS ON HOMEPAGE

if (productList) {
    displayProducts();
    updateCartCount();
}
displayAdminDashboard();
// UPDATE PRODUCT STOCK

function updateProductStock(index) {

    const stockInput = document.getElementById(
        `stock-input-${index}`
    );

    const newStock = Number(stockInput.value);

    if (stockInput.value.trim() === "" || newStock < 0 || !Number.isInteger(newStock)) {
        alert("Please enter a valid stock quantity!");
        return;
    }

    products[index].stock = newStock;

    localStorage.setItem(
        "edumartProducts",
        JSON.stringify(products)
    );

    alert("Product stock updated successfully!");

    displayAdminDashboard();
}
// CATEGORY MANAGEMENT

let categories = JSON.parse(
    localStorage.getItem("edumartCategories") || "null"
);

if (!Array.isArray(categories)) {
    categories = [
        "Books",
        "Stationery",
        "Bags",
        "Geometry",
        "Electronics"
    ];
}
// LOAD CATEGORIES INTO PRODUCT DROPDOWN

function loadProductCategories() {

    const categoryDropdown = document.getElementById("product-category");

    if (!categoryDropdown) return;

    categoryDropdown.innerHTML = `
        <option value="">Select Category</option>
    `;

    categories.forEach(category => {

        categoryDropdown.innerHTML += `
            <option value="${category}">${category}</option>
        `;
    });
}
// LOAD ADMIN CATEGORY FILTER

function loadAdminCategoryFilter() {

    const filterDropdown = document.getElementById("admin-category-filter");

    if (!filterDropdown) return;

    filterDropdown.innerHTML = '<option value="All">All Categories</option>';

    categories.forEach(category => {

        filterDropdown.innerHTML += `
            <option value="${category}">${category}</option>
        `;
    });
}

loadAdminCategoryFilter();
// FILTER ADMIN PRODUCTS BY CATEGORY

function filterAdminProducts() {

    const selectedCategory = document.getElementById(
        "admin-category-filter"
    ).value;

    const filteredProducts = selectedCategory === "All"
        ? products
        : products.filter(product => product.category === selectedCategory);

    const adminProductList = document.getElementById("admin-product-list");

    if (!adminProductList) return;

    adminProductList.innerHTML = "";

    filteredProducts.forEach(product => {

        const index = products.indexOf(product);

        adminProductList.innerHTML += `
            <div class="order-card">
                <h3>${product.name}</h3>

                <p>Category: ${product.category}</p>
                <p class="stock-info">Available Stock: ${product.stock}</p>

                ${product.stock < 10
                    ? '<p style="color:red; font-weight:bold;">⚠️ Low Stock!</p>'
                    : ''}

                <input
                    type="number"
                    id="stock-input-${index}"
                    value="${product.stock}"
                    min="0"
                >

                <button onclick="updateProductStock(${index})">
                    Update Stock
                </button>

                <img src="${product.image}" alt="${product.name}" class="admin-product-image">

                <p>Price: ₹${product.price}</p>
                <p>Old Price: ₹${product.oldPrice}</p>

                <button onclick="editProduct(${index})">Edit</button>
                <button onclick="deleteProduct(${index})">Delete</button>
            </div>
        `;
    });
}

loadProductCategories();
function displayAdminCategories() {

    const categoryList = document.getElementById("admin-category-list");

    if (!categoryList) return;

    categoryList.innerHTML = "";

    categories.forEach((category, index) => {

        categoryList.innerHTML += `
    <div class="order-card">
        <h3>${category}</h3>

        <button onclick="editCategory(${index})">
            Edit
        </button>

        <button onclick="deleteCategory(${index})">
            Delete
        </button>
    </div>
`;
    });
}

const addCategoryForm = document.getElementById("add-category-form");

if (addCategoryForm) {

    addCategoryForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const categoryName = document.getElementById("category-name").value.trim();

        if (categories.some(category =>
            category.toLowerCase() === categoryName.toLowerCase()
        )) {
            alert("Category already exists!");
            return;
        }

        categories.push(categoryName);

        localStorage.setItem(
            "edumartCategories",
            JSON.stringify(categories)
        );

        alert("Category added successfully!");

        addCategoryForm.reset();

        displayAdminCategories();
    });
}

displayAdminCategories();
// EDIT CATEGORY

function editCategory(index) {

    const oldCategory = categories[index];

    const newCategory = prompt("Enter new category name:", oldCategory);

    if (!newCategory || newCategory.trim() === "") {
        return;
    }

    const updatedCategory = newCategory.trim();

    if (categories.some((category, i) =>
        i !== index && category.toLowerCase() === updatedCategory.toLowerCase()
    )) {
        alert("Category already exists!");
        return;
    }

    categories[index] = updatedCategory;

    products.forEach(product => {
        if (product.category === oldCategory) {
            product.category = updatedCategory;
        }
    });

    localStorage.setItem("edumartCategories", JSON.stringify(categories));
    localStorage.setItem("edumartProducts", JSON.stringify(products));

    displayAdminCategories();
    alert("Category updated successfully!");
}


// DELETE CATEGORY

function deleteCategory(index) {

    const categoryName = categories[index];

    const usedCategory = products.some(
        product => product.category === categoryName
    );

    if (usedCategory) {
        alert("This category is assigned to products. Change those products' categories first!");
        return;
    }

    if (confirm("Are you sure you want to delete " + categoryName + "?")) {

        categories.splice(index, 1);

        localStorage.setItem(
            "edumartCategories",
            JSON.stringify(categories)
        );

        displayAdminCategories();

        alert("Category deleted successfully!");
    }
}
// DISPLAY RECENTLY VIEWED PRODUCTS

function displayRecentlyViewed() {

    const recentList = document.getElementById("recently-viewed-list");

    if (!recentList) return;

    const recentlyViewed = JSON.parse(
        localStorage.getItem("recentlyViewed") || "[]"
    );

    recentList.innerHTML = "";

    if (recentlyViewed.length === 0) {
        recentList.innerHTML = "<p>No recently viewed products yet.</p>";
        return;
    }

    recentlyViewed.forEach(index => {

        const product = products[index];

        if (!product) return;

        recentList.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>₹${product.price}</p>

                <button onclick="window.location.href='product-details.html?id=${index}'">
                    View Details
                </button>
            </div>
        `;
    });
}
if (document.getElementById("recently-viewed-list")) {
    displayRecentlyViewed();
    window.addEventListener("pageshow", function () {
    displayRecentlyViewed();
});
}
// CONTACT FORM FUNCTIONALITY

const contactForm = document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("contact-name").value;
        const email = document.getElementById("contact-email").value;
        const message = document.getElementById("contact-message").value;

        alert("Thank you, " + name + "! Your message has been received.");

        contactForm.reset();

    });
}