function getDishTemplate(dish, dishIndex) {
    const PRICE = formatPrice(dish.price);

    return `
        <article class="dishCard">
            <h3>${dish.name}</h3>
            <p>${dish.description}</p>
            <strong class="dishPrice">${PRICE}</strong>
            <button
                type="button"
                class="addButton"
                data-index="${dishIndex}"
                aria-label="${dish.name} zum Warenkorb hinzufügen"
            >+</button>
        </article>
    `;
}

function getCategoryTemplate(category, dishesHtml) {
    return `
        <section class="menuCategory" id="${category.id}">
            <h2>
                <img src="assets/icons/${category.icon}" alt="" /> ${category.name}
            </h2>
            <img class="categoryImage" src="assets/img/${category.image}" alt="" />
            ${dishesHtml}
        </section>
    `;
}

function getBasketItemTemplate(item) {
    const DISH = DISHES[item.dishIndex];
    const MINUS_BUTTON =
        item.quantity > 1
            ? getBasketButtonTemplate(
                "minus",
                item.dishIndex,
                "-",
                "Menge verringern",
            )
            : "";
    return `<article class="basketItem">
        <h3>${DISH.name}</h3>
        <div class="basketItemDetails">
            ${MINUS_BUTTON}
            <span>${item.quantity}x</span>
            ${getBasketButtonTemplate("plus", item.dishIndex, "+", "Menge erhöhen")}
            <strong>${formatPrice(DISH.price * item.quantity)}</strong>
        </div>
    </article>`;
}

function getBasketButtonTemplate(action, dishIndex, content, label) {
    return `<button type="button" class="basketButton" data-action="${action}"
        data-index="${dishIndex}" aria-label="${label} – ${DISHES[dishIndex].name}">
        ${content}
    </button>`;
}

function formatPrice(price) {
    const PRICE_WITH_DOT = price.toFixed(2);
    return PRICE_WITH_DOT.replace(".", ",") + " €";
}
