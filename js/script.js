const catalog = document.getElementById("catalog");
const cartDialog = document.getElementById("cart");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const emptyCart = document.getElementById("empty-cart");

let cart = [];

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

    renderCart();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    renderCart();
}

function renderCart() {
    cartItems.replaceChildren();
    emptyCart.hidden = cart.length > 0;
    let total = 0;
    let count = 0;

    for (const item of cart) {
        const product = products.find(product => product.id === item.id);
        const sum = product.price * item.quantity;
        total += sum;
        count += item.quantity;

        const row = document.createElement("li");

        const cover = document.createElement("img");
        cover.src = product.image;
        cover.alt = "";

        const info = document.createElement("div");
        const title = document.createElement("h3");
        title.textContent = product.title;

        const artist = document.createElement("p");
        artist.textContent = product.artist;

        const quantity = document.createElement("span");
        quantity.textContent = item.quantity + " × " + formatPrice(product.price);
        info.append(title, artist, quantity);

        const actions = document.createElement("div");
        actions.className = "cart-actions";

        const price = document.createElement("strong");
        price.textContent = formatPrice(sum);

        const remove = document.createElement("button");
        remove.type = "button";
        remove.textContent = "Удалить";
        remove.setAttribute("aria-label", "Удалить " + product.title);
        remove.addEventListener("click", () => removeFromCart(item.id));
        actions.append(price, remove);

        row.append(cover, info, actions);
        cartItems.append(row);
    }

    cartCount.textContent = count;
    cartTotal.textContent = formatPrice(total);
}

document.getElementById("open-cart").addEventListener("click", () => {
    cartDialog.showModal();
});

document.getElementById("close-cart").addEventListener("click", () => {
    cartDialog.close();
});

renderCart();
