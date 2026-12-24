const products = [
    {
        id: 1,
        name: "Johnnie Walker Black Label",
        category: "whiskey",
        size: "750ml • 40% ABV",
        price: 3750,
        img: "https://images.unsplash.com/photo-1527281400683-1aae777175f8?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 2,
        name: "Jameson Irish Whiskey",
        category: "whiskey",
        size: "750ml • 40% ABV",
        price: 2430,
        img: "https://images.unsplash.com/photo-1569529465841-dfecdab7503b?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 3,
        name: "Grey Goose Vodka",
        category: "vodka",
        size: "750ml • 40% ABV",
        price: 3730,
        img: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 4,
        name: "Old Monk Rum",
        category: "rum",
        size: "750ml • 42.8% ABV",
        price: 490,
        img: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=500&q=80"
    }
];

let cart = [];

// Age Verification Popup
const ageModal = document.getElementById("age-modal");
document.getElementById("btn-yes").addEventListener("click", function () {
    ageModal.style.display = "none";
});
document.getElementById("btn-no").addEventListener("click", function () {
    alert("Sorry, you must be 21+ years old to enter this site.");
});

// Render Products
const productGrid = document.getElementById("product-grid");
function renderProducts(list) {
    productGrid.innerHTML = "";
    list.forEach(function (item) {
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML =
            '<img src="' + item.img + '" alt="' + item.name + '">' +
            '<h3>' + item.name + '</h3>' +
            '<p class="product-meta">' + item.size + '</p>' +
            '<div class="price">₹' + item.price + '</div>' +
            '<button class="btn-gold full-width" onclick="addToCart(' + item.id + ')">Add to Cart</button>';
        productGrid.appendChild(card);
    });
}
renderProducts(products);

// Search & Filter
const searchInput = document.getElementById("search-input");
const catBtns = document.querySelectorAll(".cat-btn");

catBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
        catBtns.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        const cat = btn.dataset.category;
        const filtered = cat === "all" ? products : products.filter(function (p) { return p.category === cat; });
        renderProducts(filtered);
    });
});

searchInput.addEventListener("input", function (e) {
    const query = e.target.value.toLowerCase();
    const filtered = products.filter(function (p) { return p.name.toLowerCase().includes(query); });
    renderProducts(filtered);
});

// Cart Functions
const cartSidebar = document.getElementById("cart-sidebar");
document.getElementById("cart-btn").addEventListener("click", function () { cartSidebar.classList.add("open"); });
document.getElementById("close-cart").addEventListener("click", function () { cartSidebar.classList.remove("open"); });

function addToCart(id) {
    const item = products.find(function (p) { return p.id === id; });
    cart.push(item);
    updateCart();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

function updateCart() {
    document.getElementById("cart-count").innerText = cart.length;
    const cartItems = document.getElementById("cart-items");
    const totalPriceEl = document.getElementById("total-price");

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-msg">Your cart is empty.</p>';
        totalPriceEl.innerText = "0";
        return;
    }

    let total = 0;
    cartItems.innerHTML = "";
    cart.forEach(function (item, idx) {
        total += item.price;
        cartItems.innerHTML +=
            '<div class="cart-item">' +
                '<div>' +
                    '<strong>' + item.name + '</strong><br>' +
                    '<small>₹' + item.price + '</small>' +
                '</div>' +
                '<button class="remove-btn" onclick="removeFromCart(' + idx + ')">Remove</button>' +
            '</div>';
    });
    totalPriceEl.innerText = total;
}

// WhatsApp Checkout
const WHATSAPP_NUMBER = "919509317066";

document.getElementById("checkout-btn").addEventListener("click", function () {
    if (cart.length === 0) {
        alert("Pehle cart mein koi product add karein!");
        return;
    }
    let message = "Hello! Mujhe ye order place karna hai:%0A%0A";
    let total = 0;
    cart.forEach(function (item, i) {
        message += (i + 1) + ". " + item.name + " - ₹" + item.price + "%0A";
        total += item.price;
    });
    message += "%0A*Total Amount: ₹" + total + "*";
    window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + message, "_blank");
});