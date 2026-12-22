const catalog = document.getElementById("catalog");
const cartDialog = document.getElementById("cart");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const emptyCart = document.getElementById("empty-cart");
const checkout = document.getElementById("checkout");
const orderDialog = document.getElementById("order");
const orderForm = document.getElementById("order-form");
const orderTitle = document.getElementById("order-title");

let cart = loadCart();

function loadCart() {
    try {
        const items = JSON.parse(localStorage.getItem("vinylCart")) || [];
        return items.filter(item =>
            Number.isInteger(item.quantity) && item.quantity > 0 &&
            products.some(product => product.id === item.id)
        );
    } catch {
        return [];
    }
}

function formatPrice(price) {
    return price.toLocaleString("ru-RU") + " ₽";
}

for (const product of products) {
    const card = document.createElement("article");
    card.className = "product";

    const cover = document.createElement("img");
    cover.src = product.image;
    cover.alt = "Обложка альбома " + product.title;
    cover.width = 280;
    cover.height = 280;

    const title = document.createElement("h3");
    title.textContent = product.title;

    const artist = document.createElement("p");
    artist.textContent = product.artist;

    const price = document.createElement("span");
    price.textContent = formatPrice(product.price);

    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Добавить в корзину";
    button.addEventListener("click", () => addToCart(product.id));

    const actions = document.createElement("div");
    actions.className = "product-actions";
    actions.append(price, button);

    card.append(cover, title, artist, actions);
    catalog.append(card);
}

function addToCart(id) {
    const item = cart.find(item => item.id === id);

    if (item) {
        item.quantity++;
    } else {
        cart.push({ id: id, quantity: 1 });
    }

    updateCart();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

function updateCart() {
    emptyCart.hidden = cart.length > 0;
    checkout.hidden = cart.length === 0;
    let total = 0;
    let count = 0;

    for (const item of cart) {
        const product = products.find(product => product.id === item.id);
        total += product.price * item.quantity;
        count += item.quantity;
    }

    cartCount.textContent = count;
    cartTotal.textContent = formatPrice(total);

    try {
        localStorage.setItem("vinylCart", JSON.stringify(cart));
    } catch {
        return;
    }
}

function renderCart() {
    cartItems.replaceChildren();

    for (const item of cart) {
        const product = products.find(product => product.id === item.id);
        const row = document.createElement("li");

        const cover = document.createElement("img");
        cover.src = product.image;
        cover.alt = "";

        const info = document.createElement("div");
        const title = document.createElement("h3");
        title.textContent = product.title;

        const artist = document.createElement("p");
        artist.textContent = product.artist;

        const controls = document.createElement("div");
        controls.className = "quantity";

        const minus = document.createElement("button");
        minus.type = "button";
        minus.textContent = "-";
        minus.setAttribute("aria-label", "Уменьшить количество " + product.title);

        const quantity = document.createElement("span");

        const plus = document.createElement("button");
        plus.type = "button";
        plus.textContent = "+";
        plus.setAttribute("aria-label", "Увеличить количество " + product.title);

        controls.append(minus, quantity, plus);
        info.append(title, artist, controls);

        const actions = document.createElement("div");
        actions.className = "cart-actions";

        const price = document.createElement("strong");

        function updateRow() {
            quantity.textContent = item.quantity;
            minus.disabled = item.quantity === 1;
            price.textContent = formatPrice(product.price * item.quantity);
        }

        function changeQuantity(step) {
            item.quantity += step;
            updateRow();
            updateCart();
        }

        minus.addEventListener("click", () => changeQuantity(-1));
        plus.addEventListener("click", () => changeQuantity(1));
        updateRow();

        const remove = document.createElement("button");
        remove.type = "button";
        remove.textContent = "Удалить";
        remove.setAttribute("aria-label", "Удалить " + product.title);
        remove.addEventListener("click", () => {
            removeFromCart(item.id);
            row.remove();
        });
        actions.append(price, remove);

        row.append(cover, info, actions);
        cartItems.append(row);
    }
}

document.getElementById("open-cart").addEventListener("click", () => {
    renderCart();
    cartDialog.showModal();
});

for (const button of document.querySelectorAll(".close-dialog")) {
    button.addEventListener("click", () => button.closest("dialog").close());
}

checkout.addEventListener("click", () => {
    cartDialog.close();
    orderTitle.textContent = "Оформление заказа";
    orderForm.hidden = false;
    orderDialog.showModal();
    orderForm.elements.firstName.focus();
});

orderForm.addEventListener("submit", event => {
    event.preventDefault();
    cart = [];
    updateCart();
    orderForm.reset();
    orderForm.hidden = true;
    orderTitle.textContent = "Заказ создан!";
    orderDialog.querySelector(".close-dialog").focus();
});

updateCart();
