const products = [
    {
        id: 1,
        name: "Long Blue Wool Coat",
        price: 8500,category: "clothes",
        image: "images/blue-coat.png",
    
    },
    {
        id: 2,
        name: "Minimal Bag",
        price: 5200,category: "bags",
        image: "images/IMG_2475.AVIF" 
    },
    {
        id: 3,
        name: "Classic Sneakers",
        price: 6900,category: "shoes",
        image: "images/IMG_2476.WEBP"
    },
{
    id: 4,
    name: "Burgundy Abaya",
    price: 9500,
    category: "clothes",
    image: "images/abaya-burgundy.png"
}];

let cart = [];

const productsContainer = document.getElementById("products");
const cartContainer = document.getElementById("cart-items");
const totalElement = document.getElementById("total");

// Показываем товары

let activeCategory = "all";

function showProducts() {
    const searchText = document
        .getElementById("search")
        .value.toLowerCase();

    productsContainer.innerHTML = "";

    const filteredProducts = products.filter(product => {
        const matchesCategory =
            activeCategory === "all" ||
            product.category === activeCategory;

        const matchesSearch =
            product.name.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;
    });

    filteredProducts.forEach(product => {
        productsContainer.innerHTML += `
            <div class="product">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>${product.price.toLocaleString("ru-RU")} ₽</p>
                <button onclick="addToCart(${product.id})">
                    В корзину
                </button>
            </div>
        `;
    });
}

function filterProducts(category) {
    activeCategory = category;
    showProducts();
}

document.getElementById("search").addEventListener("input", showProducts);

    
// Добавляем товар

function addToCart(id) {
    const product = products.find(item => item.id === id);
    cart.push(product);
    showCart();
}

// Показываем корзину

function showCart() {
    cartContainer.innerHTML = "";

    cart.forEach((item, index) => {
        cartContainer.innerHTML += `
            <p>
                ${item.name} — ${item.price.toLocaleString("ru-RU")} ₽
                <button onclick="removeFromCart(${index})">
                    Удалить
                </button>
            </p>
        `;
    });

    const total = cart.reduce((sum, item) => sum + item.price, 0);

    totalElement.textContent =
        `Итого: ${total.toLocaleString("ru-RU")} ₽`;
}

// Удаляем товар

function removeFromCart(index) {
    cart.splice(index, 1);
    showCart();
}

// Запускаем магазин

showProducts();
showCart();