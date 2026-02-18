const products = [
    {
        id: 1,
        name: "Running Shoes",
        price: 1999,
        image: "https://via.placeholder.com/200"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 2999,
        image: "https://via.placeholder.com/200"
    },
    {
        id: 3,
        name: "Backpack",
        price: 999,
        image: "https://via.placeholder.com/200"
    },
    {
        id: 4,
        name: "Headphones",
        price: 1499,
        image: "https://via.placeholder.com/200"
    }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const productList = document.getElementById("product-list");
const cartCount = document.getElementById("cart-count");
const cartItems = document.getElementById("cart-items");
const totalPrice = document.getElementById("total-price");
const cartSidebar = document.getElementById("cart-sidebar");

function displayProducts() {
    productList.innerHTML = "";
    products.forEach(product => {
        const div = document.createElement("div");
        div.classList.add("product");
        div.innerHTML = `
            <img src="${product.image}">
            <h3>${product.name}</h3>
            <p>₹${product.price}</p>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        productList.appendChild(div);
    });
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);
    updateCart();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

function updateCart() {
    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;

        const div = document.createElement("div");
        div.classList.add("cart-item");
        div.innerHTML = `
            <span>${item.name} - ₹${item.price}</span>
            <button class="remove-btn" onclick="removeFromCart(${index})">X</button>
        `;
        cartItems.appendChild(div);
    });

    totalPrice.textContent = total;
    cartCount.textContent = cart.length;

    localStorage.setItem("cart", JSON.stringify(cart));
}

function toggleCart() {
    cartSidebar.classList.toggle("active");
}

displayProducts();
updateCart();