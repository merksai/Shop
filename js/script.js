const catalog = document.getElementById("catalog");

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
    price.textContent = product.price.toLocaleString("ru-RU") + " ₽";

    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Добавить в корзину";

    const actions = document.createElement("div");
    actions.className = "product-actions";
    actions.append(price, button);

    card.append(cover, title, artist, actions);
    catalog.append(card);
}
